
    const form = document.getElementById('contactForm');
    const toast = document.getElementById('toast');

    const fields = [
      document.getElementById('firstName'),
      document.getElementById('lastName'),
      document.getElementById('email'),
      document.getElementById('message')
    ];
    const radioBoxes = document.querySelectorAll('.radio-box');
    radioBoxes.forEach(box => {
      box.addEventListener('click', () => {
        radioBoxes.forEach(item => item.classList.remove('active'));
        box.classList.add('active');
      });
    });
    function showError(input, message) {
      const error = input.parentElement.querySelector('.error');
      error.textContent = message;
      error.classList.add('show');
      input.style.borderColor = 'hsl(0, 66%, 54%)';
    }
    function clearError(input) {
      const error = input.parentElement.querySelector('.error');
      error.classList.remove('show');
      input.style.borderColor = 'hsl(186, 15%, 59%)';
    }
    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      fields.forEach(field => {
        if (field.value.trim() === '') {
          showError(field, 'This field is required');
          valid = false;
        } else {
          clearError(field);
        }
      });
      const email = document.getElementById('email');
      if (email.value.trim() !== '' && !validateEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        valid = false;
      }
      const selectedQuery = document.querySelector('input[name="query"]:checked');
      const queryError = document.getElementById('queryError');
      if (!selectedQuery) {
        queryError.classList.add('show');
        valid = false;
      } else {
        queryError.classList.remove('show');
      }
      const consent = document.getElementById('consent');
      const consentError = document.getElementById('consentError');
      if (!consent.checked) {
        consentError.classList.add('show');
        valid = false;
      } else {
        consentError.classList.remove('show');
      }
      if (valid) {
        toast.classList.add('show');

        form.reset();

        radioBoxes.forEach(item => item.classList.remove('active'));

        setTimeout(() => {
          toast.classList.remove('show');
        }, 4000);
      }
    });
