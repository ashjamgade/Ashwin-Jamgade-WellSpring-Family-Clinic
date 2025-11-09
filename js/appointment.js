document.addEventListener('DOMContentLoaded', function() {
    const appointmentForm = document.getElementById('appointment-form');
    const apptFormStatusDiv = document.getElementById('appt-form-status');

    function displayApptError(inputElement, message) {
        const errorDiv = document.getElementById(`${inputElement.id}-error`);
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
            inputElement.classList.add('input-error');
        }
    }

    function clearApptError(inputElement) {
        const errorDiv = document.getElementById(`${inputElement.id}-error`);
        if (errorDiv) {
            errorDiv.textContent = '';
            errorDiv.style.display = 'none';
            inputElement.classList.remove('input-error');
        }
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(event) {
            event.preventDefault(); 

            let isValid = true;

            apptFormStatusDiv.style.display = 'none';
            apptFormStatusDiv.textContent = '';
            document.querySelectorAll('#appointment-form .error-message').forEach(el => {
                el.textContent = '';
                el.style.display = 'none';
            });
            document.querySelectorAll('#appointment-form .input-error').forEach(el => {
                el.classList.remove('input-error');
            });

            const apptNameInput = document.getElementById('appt-name');
            if (apptNameInput.value.trim() === '') {
                displayApptError(apptNameInput, 'Full Name is required.');
                isValid = false;
            } else {
                clearApptError(apptNameInput);
            }

            const apptEmailInput = document.getElementById('appt-email');
            if (apptEmailInput.value.trim() === '') {
                displayApptError(apptEmailInput, 'Email is required.');
                isValid = false;
            } else if (!isValidEmail(apptEmailInput.value.trim())) {
                displayApptError(apptEmailInput, 'Please enter a valid email address.');
                isValid = false;
            } else {
                clearApptError(apptEmailInput);
            }

            const apptDateInput = document.getElementById('appt-date');
            if (apptDateInput.value.trim() === '') {
                displayApptError(apptDateInput, 'Preferred Date is required.');
                isValid = false;
            } else {
                const selectedDate = new Date(apptDateInput.value);
                const today = new Date();
                today.setHours(0,0,0,0); 
                if (selectedDate < today) {
                    displayApptError(apptDateInput, 'Please select a future date.');
                    isValid = false;
                } else {
                    clearApptError(apptDateInput);
                }
            }

            // Validate Message
            const apptMessageInput = document.getElementById('appt-message');
            if (apptMessageInput.value.trim() === '') {
                displayApptError(apptMessageInput, 'Reason for appointment is required.');
                isValid = false;
            } else {
                clearApptError(apptMessageInput);
            }

            if (isValid) {
                apptFormStatusDiv.style.backgroundColor = '#d4edda';
                apptFormStatusDiv.style.borderColor = '#28a745';
                apptFormStatusDiv.style.color = '#155724';
                apptFormStatusDiv.textContent = 'Appointment request submitted! We will contact you soon to confirm.';
                apptFormStatusDiv.style.display = 'block';
                appointmentForm.reset(); 
            } else {
                apptFormStatusDiv.style.backgroundColor = '#f8d7da';
                apptFormStatusDiv.style.borderColor = '#dc3545';
                apptFormStatusDiv.style.color = '#721c24';
                apptFormStatusDiv.textContent = 'Please correct the errors above and try again.';
                apptFormStatusDiv.style.display = 'block';
            }
        });
    }

    document.querySelectorAll('#appointment-form input, #appointment-form textarea').forEach(input => {
        input.addEventListener('input', function() {
            clearApptError(this);
        });
        if (input.type === 'date') {
            input.addEventListener('change', function() {
                clearApptError(this);
            });
        }
    });
});