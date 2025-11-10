// Declaração da função double
function double(n) {
    return n * 2;
}

// Declaração da função quadruple
function quadruple(n) {
    return double(double(n));
}

// Chamada de teste
console.log("Quadruplo de 3: " + quadruple(3));  // 12