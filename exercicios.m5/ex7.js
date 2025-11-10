// Variável global x
let x = 10;

// Declaração da função shadowExample
function shadowExample(x) {
    console.log("Parâmetro x: " + x);  // Imprime o parâmetro (20)
    console.log("Variável global x: " + window.x);  // Imprime a global (10), assumindo ambiente browser; em Node.js, use global.x
}

// Chamada da função
shadowExample(20);