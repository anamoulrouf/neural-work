/* Ambrel Grid · GLSL ES 3.00 sources */
(function () {
  'use strict';

  var COMMON = `
    const float PI = 3.14159265359;
    float hash11(float p) {
      p = fract(p * 0.1031);
      p *= p + 33.33;
      p *= p + p;
      return fract(p);
    }
    vec2 hash21(float p) {
      vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.1030, 0.0973));
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.xx + p3.yz) * p3.zy);
    }
    vec3 fanPoint(float t, vec2 seed, vec2 origin, float len, float spread, float waveAmp, float droop, float curl, float time) {
      float rnd = mix(seed.x, floor(seed.x * 7.0) / 7.0, 0.55);
      float s = t * len;
      float s0 = 0.55;
      float target = PI + (rnd - 0.5) * spread * 0.8;
      vec2 p = origin;
      float ds = s / 20.0;
      for (int i = 0; i < 20; i++) {
        float ss = (float(i) + 0.5) * ds;
        float b1 = 1.0 - exp(-ss / s0);
        float b2 = 1.0 - exp(-pow(ss / s0, 2.0));
        float bb = mix(b1, b2, 0.5);
        float h = mix(PI, target, bb);
        float tt = ss / max(len, 0.0001);
        h += sin(ss * (1.6 + seed.y * 2.0) + seed.x * 6.283 - time * (0.7 + seed.x * 1.2) * 1.4) * waveAmp * smoothstep(0.0, 0.35, tt);
        h += (0.55 + seed.y * 0.4) * ss * droop;
        h = min(h, PI + 1.62);
        h += curl * (seed.x - 0.5) * ss * 0.25;
        p += vec2(cos(h), sin(h)) * ds;
      }
      float az = (seed.x - 0.5) * 1.4;
      return vec3(p, sin(az) * s * 0.22);
    }
    vec3 catmull3(vec3 p0, vec3 p1, vec3 p2, vec3 p3, float t) {
      float t2 = t * t;
      float t3 = t2 * t;
      return 0.5 * ((2.0 * p1) + (-p0 + p2) * t + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * t2 + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * t3);
    }
    vec3 rotX(vec3 p, float a) {
      float c = cos(a), s = sin(a);
      return vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
    }
  `;

  var FIBRE_VS = `#version 300 es
    precision highp float;
    layout(location = 0) in float aT;
    layout(location = 1) in float aSide;

    uniform mat4 uProj;
    uniform mat4 uView;
    uniform vec2 uResolution;
    uniform vec2 uHalf;
    uniform vec2 uOrigin;
    uniform vec2 uTarget;
    uniform float uTime;
    uniform float uDpr;
    uniform float uWidth;
    uniform float uDof;
    uniform float uFocus;
    uniform float uAlpha;
    uniform float uReveal;
    uniform float uSpread;
    uniform float uLength;
    uniform float uWaveAmp;
    uniform float uDroop;
    uniform float uCurl;
    uniform float uRadius;
    uniform float uRing;
    uniform float uTwist;
    uniform float uRoll;
    uniform float uScale;
    uniform float uZ;
    uniform float uDrift;
    uniform float uTilt;
    uniform float uWallX;
    uniform float uSettle;
    uniform float uIrisInner;
    uniform float uIrisOuter;
    uniform float uIrisTilt;
    uniform float uIrisY;
    uniform int uMode;

    out float vT;
    out float vSide;
    out float vAlpha;
    out float vBright;

    ${COMMON}

    vec2 toWorld(vec2 f) {
      return vec2((f.x - 0.5) * 2.0 * uHalf.x, (0.5 - f.y) * 2.0 * uHalf.y);
    }

    const vec2 PATH[16] = vec2[16](
      vec2(0.05, 0.82), vec2(0.16, 0.70), vec2(0.30, 0.55), vec2(0.40, 0.36),
      vec2(0.38, 0.18), vec2(0.26, 0.10), vec2(0.16, 0.20), vec2(0.18, 0.38),
      vec2(0.32, 0.52), vec2(0.50, 0.58), vec2(0.64, 0.52), vec2(0.70, 0.40),
      vec2(0.64, 0.30), vec2(0.54, 0.33), vec2(0.50, 0.46), vec2(0.86, 0.55)
    );

    vec2 catmull2(vec2 p0, vec2 p1, vec2 p2, vec2 p3, float t) {
      float t2 = t * t;
      float t3 = t2 * t;
      return 0.5 * ((2.0 * p1) + (-p0 + p2) * t + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * t2 + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * t3);
    }

    vec3 tubeCenter(float t) {
      float f = clamp(t, 0.0, 1.0) * 15.0;
      int i = int(floor(f));
      float lt = fract(f);
      i = clamp(i, 0, 14);
      vec2 a = PATH[max(i - 1, 0)];
      vec2 b = PATH[i];
      vec2 c = PATH[i + 1];
      vec2 d = PATH[min(i + 2, 15)];
      vec2 p = catmull2(a, b, c, d, lt);
      return vec3(toWorld(p), sin(t * PI) * 1.2 - 0.2);
    }

    vec3 posAt(float t, vec2 seed, out float satin) {
      satin = 1.0;
      if (uMode == 0) {
        return fanPoint(t, seed, uOrigin, uLength, uSpread, uWaveAmp, uDroop, uCurl, uTime);
      }
      if (uMode == 1) {
        float ph = seed.x * 6.283 + uRoll;
        float prof = mix(0.04, 0.4, smoothstep(0.0, 0.45, t)) * mix(1.0, 0.22, smoothstep(0.45, 1.0, t));
        float rad = prof * (0.9 + 0.25 * seed.y) * 2.0;
        return vec3(uTarget.x - t * uLength, uTarget.y + cos(ph) * rad, sin(ph) * rad);
      }
      if (uMode == 2) {
        float ang = (floor(seed.x * 72.0) / 72.0) * 6.283 + uRoll + (t - 0.5) * uTwist * 2.0;
        float pinch = 1.0 - smoothstep(0.0, 0.5, abs(t - 0.5) * 2.0);
        float rr = mix(uRing, 0.025, pinch) * (0.9 + 0.2 * seed.y);
        return vec3(uTarget.x + cos(ang) * rr, uTarget.y + (t - 0.5) * 2.0 * uRing, sin(ang) * rr);
      }
      if (uMode == 3) {
        vec3 c = tubeCenter(t);
        vec3 c2 = tubeCenter(min(t + 0.004, 1.0));
        vec3 c0 = tubeCenter(max(t - 0.004, 0.0));
        vec3 T = normalize(c2 - c0);
        vec3 up = vec3(0.0, 1.0, 0.0);
        vec3 N = normalize(cross(T, up));
        vec3 B = cross(T, N);
        float ph = seed.x * 6.283;
        vec3 p = c + (N * cos(ph) + B * sin(ph)) * uRadius * (0.7 + 0.4 * seed.y);
        satin = mix(0.12, 1.15, pow(abs(cos(ph)), 2.0));
        p *= uScale;
        p.x += uDrift;
        p.z += uZ;
        p = rotX(p, uTilt);
        return p;
      }
      float ang = seed.x * 6.283 + (seed.y - 0.5) * 0.4;
      float r = mix(uIrisInner, uIrisOuter, t) * (0.86 + 0.28 * seed.y);
      vec3 q = vec3(cos(ang) * r, sin(ang) * r, 0.0);
      q = vec3(q.x, q.y * cos(uIrisTilt), q.y * sin(uIrisTilt));
      q.y += (uIrisY - 0.5) * 2.0 * uHalf.y;
      return q;
    }

    void main() {
      float rnd = hash11(float(gl_InstanceID) + 1.7);
      vec2 seed = hash21(float(gl_InstanceID) * 1.31 + 4.2);
      float satin = 1.0;
      vec3 p0 = posAt(aT, seed, satin);
      float satin1 = 1.0;
      vec3 p1 = posAt(min(aT + 0.0035, 1.0), seed, satin1);

      vec4 vp0 = uView * vec4(p0, 1.0);
      vec4 cp0 = uProj * vp0;
      vec4 cp1 = uProj * uView * vec4(p1, 1.0);
      vec2 n0 = cp0.xy / cp0.w;
      vec2 n1 = cp1.xy / cp1.w;
      vec2 dir = (n1 - n0) * vec2(uResolution.x / uResolution.y, 1.0);
      dir = normalize(dir + vec2(0.00001, 0.0));
      vec2 nrm = vec2(-dir.y, dir.x);

      float depth = -vp0.z;
      float baseW = uWidth * uDpr * (0.55 + 0.9 * seed.y);
      float dof = abs(depth - uFocus) * uDof;
      float wPx = baseW + dof;
      float aDof = baseW / max(baseW + dof, 0.0001);

      float alpha = uAlpha * aDof;
      float bright = 0.8 + 0.5 * seed.y;
      if (uMode == 0) {
        alpha *= smoothstep(uReveal, uReveal - 0.06, aT);
        alpha *= smoothstep(1.0, 0.94, aT);
        if (uSettle > 0.0) {
          float sx = n0.x * 0.5 + 0.5;
          float ragged = uWallX + (seed.x - 0.5) * 0.035;
          float keep = 1.0 - smoothstep(ragged - 0.012, ragged + 0.022, sx);
          alpha *= mix(1.0, mix(0.3, 1.0, keep), uSettle);
        }
      } else if (uMode == 1) {
        alpha *= smoothstep(uReveal, uReveal - 0.08, aT);
        alpha *= smoothstep(1.0, 0.92, aT);
      } else if (uMode == 2) {
        alpha *= smoothstep(1.0, 0.9, aT);
      } else if (uMode == 3) {
        alpha *= smoothstep(1.0, 0.9, aT);
        bright *= satin;
      } else {
        bright *= mix(1.1, 0.7, aT);
        alpha *= smoothstep(1.0, 0.9, aT);
      }

      vT = aT;
      vSide = aSide;
      vAlpha = alpha;
      vBright = bright;
      gl_Position = cp0;
      gl_Position.xy += nrm * aSide * (wPx / uResolution.y) * cp0.w;
    }
  `;

  var FIBRE_FS = `#version 300 es
    precision highp float;
    in float vT;
    in float vSide;
    in float vAlpha;
    in float vBright;
    out vec4 outColor;
    const vec3 HIGHLIGHT = vec3(0.9382, 0.8135, 0.5908);
    const vec3 GOLD = vec3(0.8206, 0.5493, 0.1538);
    const vec3 DEEP = vec3(0.4187, 0.1861, 0.0448);
    void main() {
      float x = vSide;
      float body = exp(-x * x * 2.4);
      float core = exp(-x * x * 14.0);
      vec3 col = mix(DEEP, GOLD, smoothstep(0.0, 0.62, vT));
      col = mix(col, HIGHLIGHT, clamp(core * 0.8 + smoothstep(0.8, 1.0, vT) * 0.45, 0.0, 1.0));
      float a = (body * 0.45 + core * 0.75) * vAlpha * vBright;
      outColor = vec4(col * a, 1.0);
    }
  `;

  var BEAD_VS = `#version 300 es
    precision highp float;
    uniform mat4 uProj;
    uniform mat4 uView;
    uniform vec2 uResolution;
    uniform vec2 uHalf;
    uniform vec2 uOrigin;
    uniform float uTime;
    uniform float uDpr;
    uniform float uLength;
    uniform float uSpread;
    uniform float uWaveAmp;
    uniform float uDroop;
    uniform float uCurl;
    uniform float uWallX;
    uniform float uGlow;
    uniform float uSizeScale;
    out float vAlpha;
    out float vHot;

    ${COMMON}

    void main() {
      float id = float(gl_VertexID);
      vec2 seed = hash21(id * 3.7 + 1.3);
      float wallWorld = (uWallX - 0.5) * 2.0 * uHalf.x + (seed.y - 0.5) * 0.02;
      vec3 p = fanPoint(0.5, seed, uOrigin, uLength, uSpread, uWaveAmp, uDroop, uCurl, uTime);
      float found = 0.0;
      for (int i = 0; i < 28; i++) {
        float t = (float(i) + 0.5) / 28.0;
        p = fanPoint(t, seed, uOrigin, uLength, uSpread, uWaveAmp, uDroop, uCurl, uTime);
        if (p.x < wallWorld) { found = 1.0; break; }
      }
      if (found < 0.5) {
        p = fanPoint(mix(0.55, 0.92, seed.y), seed, uOrigin, uLength, uSpread, uWaveAmp, uDroop, uCurl, uTime);
      }
      gl_Position = uProj * uView * vec4(p, 1.0);
      float base = 3.0 + seed.x * seed.x * 10.0;
      float big = step(0.93, seed.y);
      float sz = mix(base, min(110.0, base * 7.0), big) * uDpr * uSizeScale;
      gl_PointSize = clamp(sz, 1.0, 110.0 * uDpr);
      float twinkle = 0.75 + 0.35 * sin(uTime * (1.2 + seed.x * 2.0) + seed.y * 9.0);
      vAlpha = (0.7 + seed.x * 1.2) * mix(0.85, 0.16, big) * uGlow * mix(1.0, 0.55, 1.0 - found) * twinkle;
      vHot = big;
    }
  `;

  var BEAD_FS = `#version 300 es
    precision highp float;
    in float vAlpha;
    in float vHot;
    out vec4 outColor;
    const vec3 HIGHLIGHT = vec3(0.9382, 0.8135, 0.5908);
    const vec3 GOLD = vec3(0.8206, 0.5493, 0.1538);
    void main() {
      vec2 q = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(q, q);
      if (r2 > 1.0) discard;
      float a = exp(-r2 * 3.5) * vAlpha;
      vec3 col = mix(GOLD, HIGHLIGHT, 0.55 + vHot * 0.3);
      outColor = vec4(col * a, 1.0);
    }
  `;

  var BOKEH_VS = `#version 300 es
    precision highp float;
    uniform vec2 uResolution;
    uniform float uTime;
    uniform float uDpr;
    uniform float uAlpha;
    out float vAlpha;
    float hash11(float p) {
      p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p);
    }
    void main() {
      float id = float(gl_VertexID);
      float r = hash11(id + 2.3);
      float r2 = hash11(id * 2.1 + 7.7);
      float x = fract(r * 7.31 - uTime * (0.006 + r2 * 0.012));
      float y = fract(r2 * 3.77 + sin(uTime * 0.11 + id) * 0.012);
      gl_Position = vec4(x * 2.0 - 1.0, y * 2.0 - 1.0, 0.0, 1.0);
      gl_PointSize = (10.0 + r2 * r2 * 150.0) * uDpr;
      vAlpha = (0.35 + r * 0.25) * uAlpha;
    }
  `;

  var BOKEH_FS = `#version 300 es
    precision highp float;
    in float vAlpha;
    out vec4 outColor;
    const vec3 HIGHLIGHT = vec3(0.9382, 0.8135, 0.5908);
    const vec3 GOLD = vec3(0.8206, 0.5493, 0.1538);
    void main() {
      vec2 q = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(q, q);
      if (r2 > 1.0) discard;
      float a = smoothstep(1.0, 0.55, r2) * vAlpha;
      outColor = vec4(mix(GOLD, HIGHLIGHT, 0.35) * a, 1.0);
    }
  `;

  var QUAD_VS = `#version 300 es
    precision highp float;
    out vec2 vUv;
    void main() {
      vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0;
      vUv = p * 0.5 + 0.5;
      gl_Position = vec4(p, 0.0, 1.0);
    }
  `;

  var BLUR_FS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform sampler2D uTex;
    uniform vec2 uTexel;
    uniform vec2 uDir;
    out vec4 outColor;
    const float W[5] = float[5](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
    void main() {
      vec3 c = texture(uTex, vUv).rgb * W[0];
      for (int i = 1; i < 5; i++) {
        vec2 off = uDir * uTexel * float(i);
        c += texture(uTex, vUv + off).rgb * W[i];
        c += texture(uTex, vUv - off).rgb * W[i];
      }
      outColor = vec4(c, 1.0);
    }
  `;

  var COMPOSITE_FS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform sampler2D uSharp;
    uniform sampler2D uB4;
    uniform sampler2D uB8;
    uniform vec3 uStage;
    out vec4 outColor;
    vec3 lin(vec3 c) { return c * c; }
    vec3 srgb(vec3 c) {
      c = clamp(c, 0.0, 1.0);
      return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
    }
    void main() {
      vec3 c = texture(uSharp, vUv).rgb;
      c += texture(uB4, vUv).rgb * 0.26;
      c += texture(uB8, vUv).rgb * 0.34;
      c = 1.0 - exp(-c * 0.95);
      vec3 col = uStage + c;
      outColor = vec4(srgb(col), 1.0);
    }
  `;

  window.Shaders = {
    FIBRE_VS: FIBRE_VS,
    FIBRE_FS: FIBRE_FS,
    BEAD_VS: BEAD_VS,
    BEAD_FS: BEAD_FS,
    BOKEH_VS: BOKEH_VS,
    BOKEH_FS: BOKEH_FS,
    QUAD_VS: QUAD_VS,
    BLUR_FS: BLUR_FS,
    COMPOSITE_FS: COMPOSITE_FS
  };
})();
