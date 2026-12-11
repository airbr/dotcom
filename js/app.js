"use strict";

const form = document.getElementById('contact-form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');
const nameInput = document.getElementById('name');
const nameError = document.getElementById('nameError');
const messageInput = document.getElementById('message');
const messageError = document.getElementById('messageError');

function validateEmail() {
  const rawValue = emailInput.value;
  const value = rawValue.trim();
  const isValidFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (rawValue.length > 100) {
    setError(emailInput, emailError, 'Error: Email must be 100 characters or fewer.');
    return false;
  }
  if (!value) {
    setError(emailInput, emailError, 'Error: Email address is required.');
    return false;
  }
  if (!isValidFormat) {
    setError(emailInput, emailError, 'Error: Enter a valid email address, such as name@example.com.');
    return false;
  }

  clearError(emailInput, emailError);
  return true;
}

function validateName() {
  if (nameInput.value.length > 70) {
    setError(nameInput, nameError, 'Error: Name must be 70 characters or fewer.');
    return false;
  }
  if (!nameInput.value.trim()) {
    setError(nameInput, nameError, 'Error: Name is required.');
    return false;
  }

  clearError(nameInput, nameError);
  return true;
}

function validateMessage() {
  if (messageInput.value.length > 500) {
    setError(messageInput, messageError, 'Error: Message must be 500 characters or fewer.');
    return false;
  }
  if (!messageInput.value.trim()) {
    setError(messageInput, messageError, 'Error: Message is required.');
    return false;
  }

  clearError(messageInput, messageError);
  return true;
}

function setError(input, errorElement, message) {
  input.setAttribute('aria-invalid', 'true');
  errorElement.textContent = message;
}

function clearError(input, errorElement) {
  input.setAttribute('aria-invalid', 'false');
  errorElement.textContent = '';
}

const fields = [
  { input: nameInput, validate: validateName },
  { input: emailInput, validate: validateEmail },
  { input: messageInput, validate: validateMessage }
];

fields.forEach(({ input, validate }) => {
  input.addEventListener('blur', validate);
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') {
      validate();
    }
  });
});

// Validate all fields on submit and focus the first invalid field
form.addEventListener('submit', (event) => {
  const invalidField = fields.find(({ validate }) => !validate());

  if (invalidField) {
    event.preventDefault();
    invalidField.input.focus();
  }
});
// Only turn off native validation if this JS file loads i.e JS is not disabled
form.setAttribute('novalidate', '');