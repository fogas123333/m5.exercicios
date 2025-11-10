// Variável global mode
let mode = "light";

// Declaração da função toggleMode
function toggleMode(mode) {
    var mode = (mode === "light") ? "dark" : "light";  // Shadowing: variável local usando var para permitir redeclaração
    console.log("Modo local (invertido): " + mode);
    return mode;
}

// Chamada de teste
let newMode = toggleMode("light");
console.log("Modo global: " + mode);  // Ainda "light" (não afetado pelo shadowing)
console.log("Novo modo retornado: " + newMode);  // "dark"