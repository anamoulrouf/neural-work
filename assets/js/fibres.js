/* Neural Work · living gold fibre field for the hero.
   Reuses the Ambrel Grid shader set: additive HDR fibres, wall beads,
   bokeh, two-level bloom, tone curve over the warm near-black stage. */
(function () {
  'use strict';

  var canvas = document.getElementById('hero-fibre');
  if (!canvas) return;
  var gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) { canvas.style.display = 'none'; return; }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function compile(type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Shader error: ' + gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }
  function program(vsSrc, fsSrc) {
    var vs = compile(gl.VERTEX_SHADER, vsSrc);
    var fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    var p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error('Link error: ' + gl.getProgramInfoLog(p)); return null; }
    var u = {};
    var n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) {
      var info = gl.getActiveUniform(p, i);
      u[info.name.replace('[0]', '')] = gl.getUniformLocation(p, info.name);
    }
    return { p: p, u: u };
  }

  var S = window.Shaders;
  if (!S) return;
  var fibre = program(S.FIBRE_VS, S.FIBRE_FS);
  var bead = program(S.BEAD_VS, S.BEAD_FS);
  var bokeh = program(S.BOKEH_VS, S.BOKEH_FS);
  var blur = program(S.QUAD_VS, S.BLUR_FS);
  var comp = program(S.QUAD_VS, S.COMPOSITE_FS);
  if (!fibre || !bead || !bokeh || !blur || !comp) return;

  /* geometry: 96-segment strip, two vertices per segment */
  var SEG = 96;
  var stripVAO = gl.createVertexArray();
  gl.bindVertexArray(stripVAO);
  var data = [];
  for (var i = 0; i <= SEG; i++) { var t = i / SEG; data.push(t, -1, t, 1); }
  var vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 1, gl.FLOAT, false, 8, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 8, 4);
  var emptyVAO = gl.createVertexArray();
  gl.bindVertexArray(null);

  var dpr = Math.min(window.devicePixelRatio || 1, 1.6);
  var W = 1, H = 1, aspect = 1;
  var halfH = Math.tan(Math.PI / 12) * 6, halfW = halfH;
  var T = {};

  function makeTarget(w, h, float) {
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (float) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    var fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { tex: tex, fb: fb, w: w, h: h };
  }
  function free(t) { if (!t) return; gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fb); }

  function resize() {
    W = Math.max(1, canvas.clientWidth);
    H = Math.max(1, canvas.clientHeight);
    aspect = W / H;
    halfH = Math.tan(Math.PI / 12) * 6;
    halfW = halfH * aspect;
    dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    var floatOK = !!gl.getExtension('EXT_color_buffer_float');
    ['hdr', 'q1', 'q2', 'e1', 'e2'].forEach(function (k) { free(T[k]); });
    T.hdr = makeTarget(canvas.width, canvas.height, floatOK);
    T.q1 = makeTarget(Math.ceil(canvas.width / 4), Math.ceil(canvas.height / 4), floatOK);
    T.q2 = makeTarget(Math.ceil(canvas.width / 4), Math.ceil(canvas.height / 4), floatOK);
    T.e1 = makeTarget(Math.ceil(canvas.width / 8), Math.ceil(canvas.height / 8), floatOK);
    T.e2 = makeTarget(Math.ceil(canvas.width / 8), Math.ceil(canvas.height / 8), floatOK);
  }

  function perspective(fovy, asp, near, far) {
    var f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  }
  function translation(x, y, z) { return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]); }

  function set1(u, n, v) { if (u[n]) gl.uniform1f(u[n], v); }
  function set2(u, n, a, b) { if (u[n]) gl.uniform2f(u[n], a, b); }
  function setM(u, n, m) { if (u[n]) gl.uniformMatrix4fv(u[n], false, m); }

  var stage = [Math.pow(14 / 255, 2), Math.pow(9 / 255, 2), Math.pow(4 / 255, 2)];
  var start = performance.now();
  var proj = perspective(Math.PI / 6, aspect, .1, 80);
  var view = translation(0, 0, -6);

  function draw(time) {
    resizeIfNeeded();
    proj = perspective(Math.PI / 6, aspect, .1, 80);
    view = translation(0, 0, -6);
    var narrow = W / H < 1 || W <= 820;
    var originY = narrow ? .36 : .55;
    var origin = [(1 - .5) * 2 * halfW, (.5 - originY) * 2 * halfH];
    var length = 2.1 * halfW * (narrow ? 1.5 : 1);
    var spread = 2.05 * (narrow ? .85 : 1);

    gl.bindFramebuffer(gl.FRAMEBUFFER, T.hdr.fb);
    gl.viewport(0, 0, T.hdr.w, T.hdr.h);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);

    /* bokeh */
    gl.useProgram(bokeh.p);
    if (bokeh.u.uResolution) gl.uniform2f(bokeh.u.uResolution, canvas.width, canvas.height);
    gl.uniform1f(bokeh.u.uTime, time);
    gl.uniform1f(bokeh.u.uDpr, dpr);
    gl.uniform1f(bokeh.u.uAlpha, narrow ? .3 : .75);
    gl.bindVertexArray(emptyVAO);
    gl.drawArrays(gl.POINTS, 0, 30);

    /* fan */
    gl.useProgram(fibre.p);
    var u = fibre.u;
    setM(u, 'uProj', proj); setM(u, 'uView', view);
    set2(u, 'uResolution', canvas.width, canvas.height);
    set2(u, 'uHalf', halfW, halfH);
    set2(u, 'uOrigin', origin[0], origin[1]);
    set2(u, 'uTarget', 0, 0);
    set1(u, 'uTime', time);
    set1(u, 'uDpr', dpr);
    set1(u, 'uWidth', 2.2);
    set1(u, 'uDof', .22);
    set1(u, 'uFocus', 6.35);
    set1(u, 'uAlpha', .85);
    set1(u, 'uReveal', 1);
    set1(u, 'uSpread', spread);
    set1(u, 'uLength', length);
    set1(u, 'uWaveAmp', .05);
    set1(u, 'uDroop', .03);
    set1(u, 'uCurl', .25);
    set1(u, 'uRadius', .1);
    set1(u, 'uRing', 1);
    set1(u, 'uTwist', 0);
    set1(u, 'uRoll', 0);
    set1(u, 'uScale', 1);
    set1(u, 'uZ', 0);
    set1(u, 'uDrift', 0);
    set1(u, 'uTilt', 0);
    set1(u, 'uWallX', .47);
    set1(u, 'uSettle', 1);
    set1(u, 'uIrisInner', .1);
    set1(u, 'uIrisOuter', .5);
    set1(u, 'uIrisTilt', .5);
    set1(u, 'uIrisY', .5);
    gl.uniform1i(u.uMode, 0);
    gl.bindVertexArray(stripVAO);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, 300);

    /* wall beads */
    gl.useProgram(bead.p);
    var b = bead.u;
    setM(b, 'uProj', proj); setM(b, 'uView', view);
    set2(b, 'uResolution', canvas.width, canvas.height);
    set2(b, 'uHalf', halfW, halfH);
    set2(b, 'uOrigin', origin[0], origin[1]);
    set1(b, 'uTime', time);
    set1(b, 'uDpr', dpr);
    set1(b, 'uLength', length);
    set1(b, 'uSpread', spread);
    set1(b, 'uWaveAmp', .05);
    set1(b, 'uDroop', .03);
    set1(b, 'uCurl', .25);
    set1(b, 'uWallX', .47);
    set1(b, 'uGlow', .9);
    set1(b, 'uSizeScale', Math.min(1, W / 1440));
    gl.bindVertexArray(emptyVAO);
    gl.drawArrays(gl.POINTS, 0, 260);

    gl.disable(gl.BLEND);

    /* bloom */
    function blurPass(src, dst, dx, dy, tw, th) {
      gl.useProgram(blur.p);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, src.tex);
      gl.uniform1i(blur.u.uTex, 0);
      gl.uniform2f(blur.u.uTexel, tw, th);
      gl.uniform2f(blur.u.uDir, dx, dy);
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb);
      gl.viewport(0, 0, dst.w, dst.h);
      gl.bindVertexArray(emptyVAO);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    blurPass(T.hdr, T.q1, 1, 0, 1 / T.hdr.w, 1 / T.hdr.h);
    blurPass(T.q1, T.q2, 0, 1, 1 / T.q1.w, 1 / T.q1.h);
    blurPass(T.q2, T.e1, 1, 0, 1 / T.q2.w, 1 / T.q2.h);
    blurPass(T.e1, T.e2, 0, 1, 1 / T.e1.w, 1 / T.e1.h);

    /* composite */
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(comp.p);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.hdr.tex); gl.uniform1i(comp.u.uSharp, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T.q2.tex); gl.uniform1i(comp.u.uB4, 1);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, T.e2.tex); gl.uniform1i(comp.u.uB8, 2);
    gl.uniform3fv(comp.u.uStage, stage);
    gl.bindVertexArray(emptyVAO);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  var lastW = 0, lastH = 0;
  function resizeIfNeeded() {
    if (canvas.clientWidth !== lastW || canvas.clientHeight !== lastH) {
      lastW = canvas.clientWidth; lastH = canvas.clientHeight;
      resize();
    }
  }

  var visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }).observe(canvas);
  }

  resizeIfNeeded();
  if (reduced) { draw(0); return; }

  /* The clock only advances while motion is running, so pausing freezes the
     field in place and resuming continues from the same frame. */
  var docEl = document.documentElement;
  var clock = 0, last = 0, drawnOnce = false;
  function frame(now) {
    var paused = docEl.classList.contains('motion-paused');
    if (!paused) clock += Math.min(100, now - last) / 1000;
    last = now;
    if (visible && (!paused || !drawnOnce || canvas.clientWidth !== lastW || canvas.clientHeight !== lastH)) {
      draw(clock);
      drawnOnce = true;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(function (t) { last = t; frame(t); });
})();
