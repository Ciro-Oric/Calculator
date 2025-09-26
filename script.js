let display = document.getElementById("display");

// Função para adicionar números ou operadores
function appendNumber(value) {
    display.value += value;
}

// Função para limpar o display
function clearDisplay() {
    display.value = "";
}

// Função para calcular o resultado
function calculateResult() {
    try {
        let result = eval(display.value);

        // Verifica divisão por zero
        if (result === Infinity || result === -Infinity) {
            display.value = "Erro: divisão por 0";
        } else {
            display.value = result;
        }
    } catch (error) {
        display.value = "Erro";
    }
}
