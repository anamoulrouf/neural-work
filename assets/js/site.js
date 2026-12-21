/* Neural Work site behavior: menu, header, reveals, filters, brief builder. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- header ---- */
  var header = doc.querySelector('[data-header]');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- reading progress + back to top ---- */
  var scrollProgress = doc.createElement('div');
  scrollProgress.className = 'scroll-progress';
  scrollProgress.setAttribute('aria-hidden', 'true');
  var toTop = doc.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Back to top');
  toTop.textContent = '↑';
  doc.body.appendChild(scrollProgress);
  doc.body.appendChild(toTop);
  var updateScrollChrome = function () {
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    var progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    scrollProgress.style.transform = 'scaleX(' + progress + ')';
    toTop.classList.toggle('is-visible', window.scrollY > 700);
  };
  updateScrollChrome();
  window.addEventListener('scroll', updateScrollChrome, { passive: true });
  window.addEventListener('resize', updateScrollChrome);
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---- pointer micro-interactions (fine pointers only) ---- */
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  if (!reduceMotion && finePointer) {
    Array.prototype.forEach.call(doc.querySelectorAll('.btn'), function (el) {
      el.classList.add('is-magnetic');
      el.addEventListener('pointermove', function (event) {
        var rect = el.getBoundingClientRect();
        var x = event.clientX - (rect.left + rect.width / 2);
        var y = event.clientY - (rect.top + rect.height / 2);
        var mx = Math.max(-5, Math.min(5, x * 0.08));
        var my = Math.max(-4, Math.min(4, y * 0.08));
        el.style.setProperty('--mx', mx.toFixed(1) + 'px');
        el.style.setProperty('--my', my.toFixed(1) + 'px');
      });
      el.addEventListener('pointerleave', function () {
        el.style.setProperty('--mx', '0px');
        el.style.setProperty('--my', '0px');
      });
    });

    Array.prototype.forEach.call(doc.querySelectorAll('.product'), function (card) {
      var win = card.querySelector('.product-window');
      if (!win) return;
      card.addEventListener('pointermove', function (event) {
        var rect = win.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var x = (event.clientX - rect.left) / rect.width;
        var y = (event.clientY - rect.top) / rect.height;
        win.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        win.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        win.style.setProperty('--ry', ((x - 0.5) * 5).toFixed(2) + 'deg');
        win.style.setProperty('--rx', ((0.5 - y) * 5).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', function () {
        win.style.setProperty('--mx', '50%');
        win.style.setProperty('--my', '50%');
        win.style.setProperty('--rx', '0deg');
        win.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---- mobile menu ---- */
  var toggle = doc.querySelector('[data-menu-toggle]');
  var menu = doc.querySelector('[data-menu]');
  var main = doc.querySelector('main');
  var footer = doc.querySelector('.site-footer');

  if (toggle && menu) {
    var label = toggle.querySelector('.menu-toggle-label');

    var setMenu = function (open, restoreFocus) {
      toggle.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Close' : 'Menu';
      menu.hidden = !open;
      doc.body.classList.toggle('menu-open', open);
      if (main) main.inert = open;
      if (footer) footer.inert = open;
      if (open) {
        var first = menu.querySelector('a, button');
        if (first) first.focus();
      } else if (restoreFocus !== false) {
        toggle.focus();
      }
    };

    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        setMenu(false);
      }
    });

    var desktop = window.matchMedia('(min-width: 901px)');
    var onBreakpoint = function (event) {
      if (event.matches && !menu.hidden) setMenu(false, false);
    };
    if (desktop.addEventListener) desktop.addEventListener('change', onBreakpoint);
    else if (desktop.addListener) desktop.addListener(onBreakpoint);
  }

  /* ---- pause motion (WCAG 2.2.2) ---- */
  var motionToggle = doc.querySelector('[data-motion-toggle]');
  if (motionToggle && !reduceMotion) {
    var setMotion = function (paused) {
      root.classList.toggle('motion-paused', paused);
      motionToggle.setAttribute('aria-pressed', String(paused));
      motionToggle.textContent = paused ? 'Play motion' : 'Pause motion';
    };
    var storedMotion = null;
    try { storedMotion = window.localStorage.getItem('nw-motion'); } catch (err) { storedMotion = null; }
    setMotion(storedMotion === 'paused');
    motionToggle.hidden = false;
    motionToggle.addEventListener('click', function () {
      var paused = !root.classList.contains('motion-paused');
      setMotion(paused);
      try { window.localStorage.setItem('nw-motion', paused ? 'paused' : 'running'); } catch (err) { /* storage unavailable */ }
    });
  }

  /* ---- year ---- */
  var years = doc.querySelectorAll('[data-year]');
  var year = String(new Date().getFullYear());
  for (var y = 0; y < years.length; y++) years[y].textContent = year;

  /* ---- reveal on scroll ---- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('[data-reveal]'));
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      revealEls.forEach(function (el) {
        var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) {
          return c.hasAttribute && c.hasAttribute('data-reveal');
        });
        var index = siblings.indexOf(el);
        if (index > 0) el.style.transitionDelay = Math.min(index * 60, 240) + 'ms';
      });
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      revealEls.forEach(function (el) { observer.observe(el); });
    }
  }

  /* ---- product filters ---- */
  var filterBar = doc.querySelector('[data-filter-bar]');
  if (filterBar) {
    var chips = Array.prototype.slice.call(filterBar.querySelectorAll('[data-filter]'));
    var products = Array.prototype.slice.call(doc.querySelectorAll('[data-product]'));
    var count = doc.querySelector('[data-filter-count]');
    var empty = doc.querySelector('[data-empty]');
    var reset = doc.querySelector('[data-filter-reset]');

    var applyFilter = function (category, animate) {
      var shown = 0;
      products.forEach(function (product) {
        var cats = (product.getAttribute('data-cat') || '').split(/\s+/);
        var show = category === 'all' || cats.indexOf(category) !== -1;
        product.hidden = !show;
        if (show) {
          shown++;
          if (animate && !reduceMotion) {
            product.classList.remove('is-filtered-in');
            void product.offsetWidth;
            product.classList.add('is-filtered-in');
          }
        } else {
          product.classList.remove('is-filtered-in');
        }
      });
      if (count) {
        count.textContent = shown + (shown === 1 ? ' product' : ' products');
        if (animate && !reduceMotion) {
          count.classList.remove('is-updated');
          void count.offsetWidth;
          count.classList.add('is-updated');
        }
      }
      if (empty) empty.hidden = shown !== 0;
    };

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        applyFilter(chip.getAttribute('data-filter'), true);
      });
    });
    if (reset) {
      reset.addEventListener('click', function () {
        var all = chips[0];
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === all)); });
        if (all) all.focus();
        applyFilter('all', true);
      });
    }
    applyFilter('all');
  }

  /* ---- project brief builder ---- */
  var form = doc.querySelector('[data-brief-form]');
  if (form) {
    form.noValidate = true;
    var preview = doc.querySelector('[data-brief-preview]');
    var previewText = preview ? preview.querySelector('[data-preview-text]') : null;
    var copyButton = doc.querySelector('[data-copy-brief]');
    var copyStatus = doc.querySelector('[data-copy-status]');
    var openLink = doc.querySelector('[data-open-form]');
    var tallyUrl = openLink ? openLink.href : 'https://tally.so/r/68Yz7O';
    var fields = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));

    var messageFor = function (field) {
      var value = (field.value || '').trim();
      if (field.hasAttribute('required') && !value) {
        return (field.getAttribute('data-label') || 'This field') + ' is required.';
      }
      if (field.type === 'email' && value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) {
        return 'Enter a valid email address.';
      }
      return '';
    };

    var validate = function (field) {
      var wrap = field.closest('.field');
      if (!wrap) return true;
      var error = wrap.querySelector('.error');
      var message = messageFor(field);
      wrap.classList.toggle('is-invalid', Boolean(message));
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (error) error.textContent = message;
      return !message;
    };

    fields.forEach(function (field) {
      field.addEventListener('input', function () {
        if (field.closest('.field') && field.closest('.field').classList.contains('is-invalid')) validate(field);
      });
      field.addEventListener('change', function () { validate(field); });
    });

    var value = function (id) {
      var el = doc.getElementById(id);
      return el && el.value ? el.value.trim() : '';
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var invalid = [];
      fields.forEach(function (field) {
        if (!validate(field)) invalid.push(field);
      });
      if (invalid.length) {
        invalid[0].focus();
        return;
      }

      var brief = [
        'Neural Work project brief',
        '----------------------------------------',
        'Name: ' + value('brief-name'),
        'Email: ' + value('brief-email'),
        'Company: ' + (value('brief-company') || '—'),
        'Stage: ' + (value('brief-stage') || '—'),
        'Help with: ' + (value('brief-help') || '—'),
        'Timeline: ' + (value('brief-timeline') || '—'),
        '',
        'The brief',
        '----------------------------------------',
        value('brief-body')
      ].join('\n');

      if (preview && previewText) {
        previewText.textContent = brief;
        preview.hidden = false;
        if (copyStatus) copyStatus.textContent = '';
        preview.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
        if (copyButton) copyButton.focus();
      }
      form.dataset.brief = brief;
    });

    if (copyButton) {
      var copyLabel = copyButton.textContent.trim();
      var copyTimer = null;
      copyButton.addEventListener('click', function () {
        var brief = form.dataset.brief || '';
        var done = function (ok) {
          if (copyStatus) copyStatus.textContent = ok ? 'Copied. Paste it into the project form.' : 'Copy failed. Select the brief and copy it manually.';
          if (ok) {
            copyButton.classList.add('is-copied');
            copyButton.textContent = 'Copied ✓';
            if (copyTimer) window.clearTimeout(copyTimer);
            copyTimer = window.setTimeout(function () {
              copyButton.classList.remove('is-copied');
              copyButton.textContent = copyLabel;
            }, 1800);
          }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(brief).then(function () { done(true); }, function () { done(false); });
        } else {
          var area = doc.createElement('textarea');
          area.value = brief;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          doc.body.appendChild(area);
          area.select();
          var ok = false;
          try { ok = doc.execCommand('copy'); } catch (err) { ok = false; }
          doc.body.removeChild(area);
          done(ok);
        }
      });
    }

    if (openLink) {
      openLink.addEventListener('click', function () {
        if (copyStatus && form.dataset.brief) copyStatus.textContent = 'Opening the project form — paste your brief there.';
      });
    }
    form.setAttribute('data-tally', tallyUrl);
  }
})();
