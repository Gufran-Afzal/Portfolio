(function () {
  'use strict';

  var form = document.getElementById('themeApplication');
  if (!form) return;

  var button = form.querySelector('button[type="submit"]');
  var label = button.querySelector('.contact-form-btn_label');
  var loading = button.querySelector('.contact-form-btn_loading');
  var error = document.getElementById('themeApplicationError');
  var errorText = document.getElementById('themeApplicationErrorText');
  var success = document.getElementById('themeApplicationSuccess');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    error.hidden = true;

    if (!form.reportValidity()) return;

    if (form.elements._website.value.trim()) {
      form.reset();
      form.hidden = true;
      success.hidden = false;
      success.focus();
      return;
    }

    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    label.hidden = true;
    loading.hidden = false;

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    }).then(function (response) {
      if (!response.ok) throw new Error('Application submission failed');
      form.reset();
      form.hidden = true;
      success.hidden = false;
      success.focus();
    }).catch(function () {
      errorText.textContent = 'Your application could not be sent right now. Please try again or use the contact page.';
      error.hidden = false;
      error.focus();
    }).finally(function () {
      button.disabled = false;
      button.removeAttribute('aria-busy');
      label.hidden = false;
      loading.hidden = true;
    });
  });
}());
