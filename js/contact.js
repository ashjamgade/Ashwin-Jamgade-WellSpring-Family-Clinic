document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const formStatusDiv = document.getElementById('form-status');

    
    function displayError(inputElement, message) {
        const errorDiv = document.getElementById(`${inputElement.id}-error`);
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
            inputElement.classList.add('input-error'); 
        }
    }

    
    function clearError(inputElement) {
        const errorDiv = document.getElementById(`${inputElement.id}-error`);
        if (errorDiv) {
            errorDiv.textContent = '';
            errorDiv.style.display = 'none';
            inputElement.classList.remove('input-error');
        }
    }

    
    function isValidEmail(email) {
        // Simple regex for email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); 

            let isValid = true; 

            
            formStatusDiv.style.display = 'none';
            formStatusDiv.textContent = '';
            document.querySelectorAll('.error-message').forEach(el => {
                el.textContent = '';
                el.style.display = 'none';
            });
            document.querySelectorAll('.input-error').forEach(el => {
                el.classList.remove('input-error');
            });


            
            const nameInput = document.getElementById('name');
            if (nameInput.value.trim() === '') {
                displayError(nameInput, 'Name is required.');
                isValid = false;
            } else {
                clearError(nameInput);
            }

            
            const emailInput = document.getElementById('email');
            if (emailInput.value.trim() === '') {
                displayError(emailInput, 'Email is required.');
                isValid = false;
            } else if (!isValidEmail(emailInput.value.trim())) {
                displayError(emailInput, 'Please enter a valid email address.');
                isValid = false;
            } else {
                clearError(emailInput);
            }

            
            const subjectInput = document.getElementById('subject');
            if (subjectInput.value.trim() === '') {
                displayError(subjectInput, 'Subject is required.');
                isValid = false;
            } else {
                clearError(subjectInput);
            }

            
            const messageInput = document.getElementById('message');
            if (messageInput.value.trim() === '') {
                displayError(messageInput, 'Message is required.');
                isValid = false;
            } else {
                clearError(messageInput);
            }

            
            if (isValid) {
                formStatusDiv.style.backgroundColor = '#d4edda'; 
                formStatusDiv.style.borderColor = '#28a745';     
                formStatusDiv.style.color = '#155724';           
                formStatusDiv.textContent = 'Thank you for your message! We will get back to you soon.';
                formStatusDiv.style.display = 'block';
                contactForm.reset(); 
            } else {
                formStatusDiv.style.backgroundColor = '#f8d7da'; 
                formStatusDiv.style.borderColor = '#dc3545';     
                formStatusDiv.style.color = '#721c24';           
                formStatusDiv.textContent = 'Please correct the errors above and try again.';
                formStatusDiv.style.display = 'block';
            }
        });
    }

    
    document.querySelectorAll('#contact-form input, #contact-form textarea').forEach(input => {
        input.addEventListener('input', function() {
            clearError(this); 
            
        });
    });
});