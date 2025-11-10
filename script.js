let displayValue = '123456789*/-+';
const display = document.getElementById('display');
const MAX_CHARACTERS = 1000;

function updateDisplay() {
    if (displayValue.length > MAX_CHARACTERS) {
        displayValue = displayValue.substring(0, MAX_CHARACTERS);
    }
    display.textContent = displayValue;
    display.scrollLeft = display.scrollWidth;
}

function appendNumber(number) {
    if (displayValue === '0' && number !== '.') {
        displayValue = number;
    } else if (displayValue === '123456789*/-+') {
        displayValue = number;
    } else {
        if (displayValue.length < MAX_CHARACTERS) {
            displayValue += number;
        }
    }
    updateDisplay();
}

function appendOperator(operator) {
    if (displayValue === '123456789*/-+') {
        displayValue = '0' + operator;
    } else {
        const lastChar = displayValue[displayValue.length - 1];
        
        if (['+', '-', '*', '/'].includes(lastChar)) {
            displayValue = displayValue.slice(0, -1) + operator;
        } else {
            if (displayValue.length < MAX_CHARACTERS) {
                displayValue += operator;
            }
        }
    }
    updateDisplay();
}

function calculate() {
    try {
        if (displayValue === '123456789*/-+') {
            displayValue = '0';
            updateDisplay();
            return;
        }
        
        let expression = displayValue.replace(/x/g, '*');
        
        const lastChar = expression[expression.length - 1];
        if (['+', '-', '*', '/'].includes(lastChar)) {
            expression = expression.slice(0, -1);
        }
        
        const result = eval(expression);
        
        if (!isFinite(result)) {
            displayValue = 'Error';
        } else {
            let resultStr = result.toString();
            
            if (resultStr.includes('.')) {
                const parts = resultStr.split('.');
                if (parts[1].length > 10) {
                    resultStr = parseFloat(result).toFixed(10);
                    resultStr = parseFloat(resultStr).toString();
                }
            }
            
            displayValue = resultStr;
        }
    } catch (error) {
        displayValue = 'Error';
    }
    updateDisplay();
}

function clearDisplay() {
    displayValue = '0';
    updateDisplay();
}

function deleteLast() {
    if (displayValue === '123456789*/-+') {
        displayValue = '0';
    } else if (displayValue.length === 1 || displayValue === 'Error') {
        displayValue = '0';
    } else {
        displayValue = displayValue.slice(0, -1);
    }
    updateDisplay();
}

document.addEventListener('keydown', function(event) {
    if (event.key >= '0' && event.key <= '9') {
        appendNumber(event.key);
    } else if (event.key === '.') {
        appendNumber('.');
    } else if (event.key === '+') {
        appendOperator('+');
    } else if (event.key === '-') {
        appendOperator('-');
    } else if (event.key === '*' || event.key === 'x') {
        appendOperator('*');
    } else if (event.key === '/') {
        appendOperator('/');
    } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        calculate();
    } else if (event.key === 'Escape' || event.key === 'c' || event.key === 'C') {
        clearDisplay();
    } else if (event.key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    }
});

updateDisplay();