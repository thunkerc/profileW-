// Contact form validation
class ContactFormValidator {
  constructor() {
    this.form = document.querySelector('.contacts-form');
    this.submitBtn = document.getElementById('btn-submit');
    
    this.fields = {
      fullName: {
        element: document.getElementById('fullName'),
        error: document.getElementById('fullName-error'),
        rules: { required: true, minLength: 2, maxLength: 50 }
      },
      email: {
        element: document.getElementById('email'),
        error: document.getElementById('email-error'),
        rules: { required: true, email: true, maxLength: 100 }
      },
      subject: {
        element: document.getElementById('subject'),
        error: document.getElementById('subject-error'),
        rules: { required: true, minLength: 3, maxLength: 100 }
      },
      message: {
        element: document.getElementById('message'),
        error: document.getElementById('message-error'),
        rules: { required: true, minLength: 10, maxLength: 500 }
      }
    };

    this.init();
  }

  init() {
    // Real-time validation on blur
    Object.values(this.fields).forEach(field => {
      field.element.addEventListener('blur', () => this.validateField(field));
      field.element.addEventListener('input', () => this.clearFieldError(field));
    });

    // Form submission
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  validateField(field) {
    const value = field.element.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Required validation
    if (field.rules.required && value === '') {
      errorMessage = `${this.getFieldLabel(field)} is required`;
      isValid = false;
    }
    // Min length validation
    else if (field.rules.minLength && value.length < field.rules.minLength) {
      errorMessage = `${this.getFieldLabel(field)} must be at least ${field.rules.minLength} characters`;
      isValid = false;
    }
    // Max length validation
    else if (field.rules.maxLength && value.length > field.rules.maxLength) {
      errorMessage = `${this.getFieldLabel(field)} must not exceed ${field.rules.maxLength} characters`;
      isValid = false;
    }
    // Email validation
    else if (field.rules.email && !this.isValidEmail(value)) {
      errorMessage = 'Please enter a valid email address';
      isValid = false;
    }

    if (!isValid) {
      this.showError(field, errorMessage);
    } else {
      this.clearFieldError(field);
    }

    return isValid;
  }

  validateForm() {
    let isFormValid = true;

    Object.values(this.fields).forEach(field => {
      if (!this.validateField(field)) {
        isFormValid = false;
      }
    });

    return isFormValid;
  }

  handleSubmit(e) {
    e.preventDefault();

    if (this.validateForm()) {
      this.submitBtn.disabled = true;
      this.submitBtn.textContent = 'Sending...';
      
      // Simulate API call
      setTimeout(() => {
        console.log('Form submitted successfully!');
        alert('Thank you! Your message has been sent.');
        this.form.reset();
        this.submitBtn.disabled = false;
        this.submitBtn.textContent = 'Send Message';
      }, 1500);
    }
  }

  showError(field, message) {
    field.element.classList.add('error');
    field.error.textContent = message;
    field.error.classList.add('show');
    field.element.setAttribute('aria-invalid', 'true');
  }

  clearFieldError(field) {
    field.element.classList.remove('error');
    field.error.textContent = '';
    field.error.classList.remove('show');
    field.element.setAttribute('aria-invalid', 'false');
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  getFieldLabel(field) {
    const label = field.element.previousElementSibling.textContent;
    return label.replace('*', '').trim();
  }
}

// Initialize validator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ContactFormValidator();
});