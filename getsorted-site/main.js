/* ============================================================
   getSorted. — Form Handler
   Validates email client-side, then submits to Mailchimp.
   ============================================================ */

(function () {
  const form     = document.getElementById('signup-form');
  const input    = document.getElementById('email-input');
  const formWrap = document.getElementById('form-wrap');
  const formNote = document.getElementById('form-note');
  const success  = document.getElementById('success-msg');

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  }

  function showError() {
    input.classList.add('error');
    input.focus();
  }

  function showSuccess() {
    form.style.display = 'none';
    success.classList.add('show');
  }

  /* Remove error state as soon as user types again */
  input.addEventListener('input', function () {
    input.classList.remove('error');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!isValidEmail(input.value)) {
      showError();
      return;
    }

    /*
      MAILCHIMP INTEGRATION
      ----------------------
      Once you have your Mailchimp form action URL:
      1. Set it as the form's action attribute in index.html
      2. Change the block below to submit the form properly.

      For a seamless no-redirect experience, use Mailchimp's
      JSON-P endpoint (replace /post? with /post-json? and add &c=?)
      or simply let the form submit to a new tab (target="_blank")
      and show the success state immediately.

      Simple approach (submit to new tab, show success):
      Uncomment the line below and remove the placeholder alert.
    */

    /* form.submit(); */

    /*
      Placeholder behaviour while Mailchimp isn't connected yet.
      Remove this once the form action URL is in place.
    */
    showSuccess();
  });
})();
