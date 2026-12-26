// Keep the footer year current.
document.querySelectorAll('[data-year]').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// Forms are not connected to a backend yet (see README). Until they are,
// check the fields and tell the visitor plainly that nothing was sent.
document.querySelectorAll('form[data-form]').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var status = form.querySelector('.form-status');
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (status) {
      status.textContent = form.dataset.form === 'project'
        ? 'Project inquiries open soon. This form is not sending yet.'
        : 'Conversations open soon. This form is not sending yet.';
    }
  });
});

// Sticky header: add a soft shadow once the page scrolls.
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 4); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Mobile menu: hamburger opens a panel that slides in from the right.
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var panel = document.getElementById('mobile-menu');
  if (!toggle || !panel) return;
  var root = document.documentElement;

  function focusables() {
    return panel.querySelectorAll('a[href], button:not([disabled])');
  }
  function open() {
    root.classList.add('menu-open');
    panel.removeAttribute('inert');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    var first = panel.querySelector('.panel-links a');
    if (first) first.focus();
  }
  function close(returnFocus) {
    root.classList.remove('menu-open');
    panel.setAttribute('inert', '');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener('click', function () {
    root.classList.contains('menu-open') ? close(true) : open();
  });
  document.querySelectorAll('[data-menu-close]').forEach(function (el) {
    el.addEventListener('click', function () { close(true); });
  });
  panel.querySelectorAll('a[href]').forEach(function (a) {
    a.addEventListener('click', function () { close(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (!root.classList.contains('menu-open')) return;
    if (e.key === 'Escape') { close(true); return; }
    if (e.key === 'Tab') {
      var items = focusables();
      var firstEl = items[0], lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
    }
  });
  // Close the panel if the window grows past the mobile breakpoint.
  window.matchMedia('(min-width: 861px)').addEventListener('change', function (mq) {
    if (mq.matches) close(false);
  });
})();
