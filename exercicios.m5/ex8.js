// Declaração da função isPrime
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i < n; i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Chamadas de teste para vários valores
console.log("2 é primo? " + isPrime(2));  
console.log("4 é primo? " + isPrime(4));  
console.log("7 é primo? " + isPrime(7));  
console.log("9 é primo? " + isPrime(9));  