// Program 1: City Name
        function checkCity() {
            const city = document.getElementById('cityInput').value.trim().toLowerCase();
            const result = document.getElementById('cityResult');
            if (city === 'karachi') {
                result.textContent = 'Welcome to city of lights';
            } else {
                result.textContent = 'Welcome to ' + city;
            }
        }

 // Program 2: Gender Greeting
        function greetUser() {
            const gender = document.getElementById('genderInput').value.trim().toLowerCase();
            const result = document.getElementById('genderResult');
            if (gender === 'male') {
                result.textContent = 'Good Morning Sir';
            } else if (gender === 'female') {
                result.textContent = 'Good Morning Ma’am';
            } else {
                result.textContent = 'Please enter male or female';
            }
        }

        // Program 3: Traffic Signal
        function checkSignal() {
            const color = document.getElementById('signalInput').value.trim().toLowerCase();
            const result = document.getElementById('signalResult');
            if (color === 'red') {
                result.textContent = 'Must Stop';
            } else if (color === 'yellow') {
                result.textContent = 'Ready to move';
            } else if (color === 'green') {
                result.textContent = 'Move now';
            } else {
                result.textContent = 'Invalid color';
            }
        }

        // Program 4: Fuel Check
        function checkFuel() {
            const fuel = parseFloat(document.getElementById('fuelInput').value);
            const result = document.getElementById('fuelResult');
            if (isNaN(fuel)) {
                result.textContent = 'Please enter a valid number';
            } else if (fuel < 0.25) {
                result.textContent = 'Please refill the fuel in your car';
            } else {
                result.textContent = 'Fuel level is sufficient';
            }
        }

        // Program 5: Alert Script Outputs
        function runAlertScripts() {
            let output = '';
            
            // 5a
            let a = 4;
            if (++a === 5) {
                output += '5a: given condition for variable a is true\n';
            } else {
                output += '5a: given condition for variable a is false\n';
            }

            // 5b
            let b = 82;
            if (b++ === 83) {
                output += '5b: given condition for variable b is true\n';
            } else {
                output += '5b: given condition for variable b is false\n';
            }

            // 5c
            let c = 12;
            if (c++ === 13) {
                output += '5c: condition 1 is true\n';
            } else {
                output += '5c: condition 1 is false\n';
            }
            if (c === 13) {
                output += '5c: condition 2 is true\n';
            } else {
                output += '5c: condition 2 is false\n';
            }
            if (++c < 14) {
                output += '5c: condition 3 is true\n';
            } else {
                output += '5c: condition 3 is false\n';
            }
            if (c === 14) {
                output += '5c: condition 4 is true\n';
            } else {
                output += '5c: condition 4 is false\n';
            }

            // 5d
            let materialCost = 20000;
            let laborCost = 2000;
            let totalCost = materialCost + laborCost;
            if (totalCost === laborCost + materialCost) {
                output += '5d: The cost equals\n';
            } else {
                output += '5d: The cost does not equal\n';
            }

            // 5e
            if (true) {
                output += '5e: True\n';
            }
            if (false) {
                output += '5e: False\n';
            }

            // 5f
            if ("car" < "cat") {
                output += '5f: car is smaller than cat\n';
            } else {
                output += '5f: car is not smaller than cat\n';
            }

            document.getElementById('alertResult').textContent = output;
        }

        // Program 6: Grade Calculator
        function calculateGrade() {
            const marks1 = parseFloat(document.getElementById('marks1').value);
            const marks2 = parseFloat(document.getElementById('marks2').value);
            const marks3 = parseFloat(document.getElementById('marks3').value);
            const totalMarks = parseFloat(document.getElementById('totalMarks').value);
            const result = document.getElementById('gradeResult');

            if (isNaN(marks1) || isNaN(marks2) || isNaN(marks3) || isNaN(totalMarks)) {
                result.textContent = 'Please enter valid numbers';
                return;
            }

            const obtainedMarks = marks1 + marks2 + marks3;
            const percentage = (obtainedMarks / totalMarks) * 100;
            let grade, remarks;

            if (percentage >= 80) {
                grade = 'A-one';
                remarks = 'Excellent';
            } else if (percentage >= 70) {
                grade = 'A';
                remarks = 'Good';
            } else if (percentage >= 60) {
                grade = 'B';
                remarks = 'You need to improve';
            } else {
                grade = 'Fail';
                remarks = 'Sorry';
            }

            result.textContent = `Total Marks: ${totalMarks}\nMarks Obtained: ${obtainedMarks}\nPercentage: ${percentage.toFixed(2)}%\nGrade: ${grade}\nRemarks: ${remarks}`;
        }

        // Program 7: Guess Game
        const secretNumber = Math.floor(Math.random() * 10) + 1;
        function guessNumber() {
            const guess = parseInt(document.getElementById('guessInput').value);
            const result = document.getElementById('guessResult');
            if (isNaN(guess)) {
                result.textContent = 'Please enter a valid number';
            } else if (guess === secretNumber) {
                result.textContent = 'Bingo! Correct answer';
            } else if (guess + 1 === secretNumber || guess - 1 === secretNumber) {
                result.textContent = 'Close enough to the correct answer';
            } else {
                result.textContent = 'Try again!';
            }
        }

        // Program 8: Divisible by 3
        function checkDivisible() {
            const number = parseInt(document.getElementById('divisibleInput').value);
            const result = document.getElementById('divisibleResult');
            if (isNaN(number)) {
                result.textContent = 'Please enter a valid number';
            } else if (number % 3 === 0) {
                result.textContent = `${number} is divisible by 3`;
            } else {
                result.textContent = `${number} is not divisible by 3`;
            }
        }

        // Program 9: Even or Odd
        function checkEvenOdd() {
            const number = parseInt(document.getElementById('evenOddInput').value);
            const result = document.getElementById('evenOddResult');
            if (isNaN(number)) {
                result.textContent = 'Please enter a valid number';
            } else if (number % 2 === 0) {
                result.textContent = `${number} is an even number`;
            } else {
                result.textContent = `${number} is an odd number`;
            }
        }

        // Program 10: Temperature Check
        function checkTemperature() {
            const temp = parseFloat(document.getElementById('tempInput').value);
            const result = document.getElementById('tempResult');
            if (isNaN(temp)) {
                result.textContent = 'Please enter a valid temperature';
            } else if (temp > 40) {
                result.textContent = 'It is too hot outside.';
            } else if (temp > 30) {
                result.textContent = 'The Weather today is Normal.';
            } else if (temp > 20) {
                result.textContent = 'Today’s Weather is cool.';
            } else if (temp > 10) {
                result.textContent = 'OMG! Today’s weather is so Cool.';
            } else {
                result.textContent = 'Very cold weather!';
            }
        }

        // Program 11: Calculator
        function calculate() {
            const num1 = parseFloat(document.getElementById('num1').value);
            const num2 = parseFloat(document.getElementById('num2').value);
            const operation = document.getElementById('operation').value.trim();
            const result = document.getElementById('calcResult');

            if (isNaN(num1) || isNaN(num2)) {
                result.textContent = 'Please enter valid numbers';
                return;
            }

            let calcResult;
            switch (operation) {
                case '+':
                    calcResult = num1 + num2;
                    break;
                case '-':
                    calcResult = num1 - num2;
                    break;
                case '*':
                    calcResult = num1 * num2;
                    break;
                case '/':
                    calcResult = num2 !== 0 ? num1 / num2 : 'Cannot divide by zero';
                    break;
                case '%':
                    calcResult = num2 !== 0 ? num1 % num2 : 'Cannot divide by zero';
                    break;
                default:
                    calcResult = 'Invalid operation';
            }

            result.textContent = `Result: ${calcResult}`;
        }
    
