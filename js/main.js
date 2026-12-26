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
        : 'Applications open soon. This form is not sending yet.';
    }
  });
});
