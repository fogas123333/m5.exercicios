// Declaração da função localExample
function localExample() {
    let message = "Variável local";
    console.log(message);
}

// Chamada da função
localExample();

// Tentativa de imprimir message fora da função (gerará erro ReferenceError)
try {
    console.log(message);
} catch (error) {
    console.log("Erro: " + error.message);  // Deve imprimir erro pois message é local
}