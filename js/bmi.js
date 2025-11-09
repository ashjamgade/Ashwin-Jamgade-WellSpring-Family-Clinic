document.addEventListener('DOMContentLoaded', function() {
    
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const calculateBtn = document.getElementById('calculate-bmi');
    const bmiResultDiv = document.getElementById('bmi-result');

    
    calculateBtn.addEventListener('click', function() {
        
        let height = parseFloat(heightInput.value); 
        let weight = parseFloat(weightInput.value); 

        
        if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
            bmiResultDiv.style.display = 'block'; 
            bmiResultDiv.style.backgroundColor = '#f8d7da'; 
            bmiResultDiv.style.borderColor = '#dc3545';     
            bmiResultDiv.style.color = '#721c24';
            bmiResultDiv.innerHTML = 'Please enter valid positive numbers for height and weight.';
            return; 
        }

        height = height / 100; 


        let bmi = weight / (height * height);

        bmi = bmi.toFixed(2);

        let category = '';
        let resultBackgroundColor = '';
        let resultBorderColor = '';
        let resultTextColor = '';

        if (bmi < 18.5) {
            category = 'Underweight';
            resultBackgroundColor = '#ffeeba'; 
            resultBorderColor = '#ffc107';     
            resultTextColor = '#856404';        
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            category = 'Normal';
            resultBackgroundColor = '#d4edda'; 
            resultBorderColor = '#28a745';     
            resultTextColor = '#155724';        
        } else if (bmi >= 25 && bmi <= 29.9) {
            category = 'Overweight';
            resultBackgroundColor = '#f8d7da'; 
            resultBorderColor = '#dc3545';     
            resultTextColor = '#721c24';        
        } else {
            category = 'Obese';
            resultBackgroundColor = '#f8d7da'; 
            resultBorderColor = '#dc3545';
            resultTextColor = '#721c24';        
        }

        
        bmiResultDiv.style.display = 'block'; 
        bmiResultDiv.style.backgroundColor = resultBackgroundColor;
        bmiResultDiv.style.borderColor = resultBorderColor;
        bmiResultDiv.style.color = resultTextColor;
        bmiResultDiv.innerHTML = `Your BMI is ${bmi} — ${category}`;
    });
});