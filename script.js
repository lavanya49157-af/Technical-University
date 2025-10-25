document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const formMessage = document.getElementById('formMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Clear previous errors
    clearErrors();

    let isValid = true;

    // Name validation
    if (nameInput.value.trim() === '') {
      showError(nameInput, 'Name is required');
      isValid = false;
    }

    // Email validation
    if (emailInput.value.trim() === '') {
      showError(emailInput, 'Email is required');
      isValid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
      showError(emailInput, 'Please enter a valid email');
      isValid = false;
    }

    // Message validation
    if (messageInput.value.trim() === '') {
      showError(messageInput, 'Message is required');
      isValid = false;
    }

    if (isValid) {
      // Simulate form submission
      formMessage.style.color = 'green';
      formMessage.textContent = 'Thank you for contacting us! We will get back to you shortly.';
      form.reset();
    }
  });

  function showError(input, message) {
    const formGroup = input.parentElement;
    const errorEl = formGroup.querySelector('.error');
    errorEl.textContent = message;
    errorEl.style.display = 'block';
    input.style.borderColor = 'red';
  }

  function clearErrors() {
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => {
      error.textContent = '';
      error.style.display = 'none';
    });
    [nameInput, emailInput, messageInput].forEach(input => {
      input.style.borderColor = '#ccc';
    });
    formMessage.textContent = '';
  }

  function validateEmail(email) {
    // Basic email regex
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
  }
});