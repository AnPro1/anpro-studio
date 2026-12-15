// Footer year
const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

// Reveal email address
const showMailBtn = document.getElementById('show-mail');
const mail = document.getElementById('mail');

if (showMailBtn && mail) {
  showMailBtn.addEventListener('click', () => {
    const address = 'anpro.studio.info' + '@' + 'gmail.com';

    const link = document.createElement('a');
    link.href = 'mailto:' + address;
    link.textContent = address;

    mail.replaceChildren(link);
    mail.classList.add('show');
    showMailBtn.setAttribute('aria-expanded', 'true');
  });
}

// Form success message
const formStatus = document.getElementById('form-status');

if (formStatus && location.hash === '#sent') {
  formStatus.hidden = false;
  history.replaceState(null, '', location.pathname);
}

// Captcha check + AJAX submit
const form = document.querySelector('.contact-form');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const token = form.querySelector('[name=h-captcha-response]')?.value;
    if (!token) {
      alert('Please complete the captcha first.');
      return;
    }

    const submitBtn = form.querySelector('[type=submit]');
    if (submitBtn) submitBtn.disabled = true;

    // success = true/false
    const showStatus = (success) => {
      if (!formStatus) return;
      formStatus.hidden = false;

      if (success) {
        formStatus.textContent = 'Thank you! Your message has been sent.';
        return;
      }

      // Something went wrong
      const address = 'anpro.studio.info' + '@' + 'gmail.com';
      const link = document.createElement('a');
      link.href = 'mailto:' + address;
      link.textContent = address;

      formStatus.textContent = 'Something went wrong. Please email me directly at ';
      formStatus.append(link, '.');
    };

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const result = await response.json();

      if (result.success) {
        form.reset();
        if (window.hcaptcha) hcaptcha.reset();
        showStatus(true);
      } else {
        throw new Error(result.message || 'Submit failed');
      }
    } catch (err) {
      showStatus(false);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}