let currentInput = '';
let operator = '';
let firstValue = '';

function appendNumber(number) {
    currentInput += number;
    updateDisplay();
}

function setOperator(op) {
    if (firstValue === '') {
        firstValue = currentInput;
        currentInput = '';
        operator = op;
    }
}

function clearDisplay() {
    currentInput = '';
    firstValue = '';
    operator = '';
    updateDisplay();
}

function calculateResult() {
    if(firstValue !== '' && currentInput !== '') {
        let result;
        let num1 = parseFloat(firstValue);
        let num2 = parseFloat(currentInput);
        
        switch (operator) {
            case '+':
                result = parseFloat(firstValue) + parseFloat(currentInput);
                break;
            case '-':
                result = parseFloat(firstValue) - parseFloat(currentInput);
                break;
            case '*':
                result = parseFloat(firstValue) * parseFloat(currentInput);
                break;
            case '/':
                result = parseFloat(firstValue) / parseFloat(currentInput);
                break;
            default:
                return;
        }
        currentInput = result.toString();
        firstValue = '';
        operator = '';
        updateDisplay();
    }

}

function updateDisplay() {
    document.getElementById('display').value = currentInput || '0';
}