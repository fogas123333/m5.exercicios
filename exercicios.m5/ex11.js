// Declaração da função average
function average(scores) {
    let sum = 0;
    for (let score of scores) {
        sum += score;
    }
    return sum / scores.length;
}

// Chamada de teste
console.log("Média de [8, 7.5, 9, 10]: " + average([8, 7.5, 9, 10]));  // 8.625