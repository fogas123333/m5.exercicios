// Variável global analysisType
let analysisType = "sum";

// Declaração da função analyzeNumbers
function analyzeNumbers(analysisType, numbers) {
    // Shadowing de analysisType: declarando uma variável local com o mesmo nome usando var
    var analysisType = analysisType;  // Agora, analysisType local "sombra" o parâmetro

    // Funções auxiliares
    function sumNumbers(arr) {
        let sum = 0;
        for (let num of arr) {
            sum += num;
        }
        return sum;
    }

    function averageNumbers(arr) {
        let sum = sumNumbers(arr);
        return sum / arr.length;
    }

    // Lógica baseada no parâmetro shadowed (usando a variável local)
    if (analysisType === "sum") {
        return sumNumbers(numbers);
    } else if (analysisType === "average") {
        return averageNumbers(numbers);
    }
    return null;  // Caso inválido
}

// Chamadas de teste
console.log("Soma de [1,2,3,4]: " + analyzeNumbers("sum", [1, 2, 3, 4]));      // 10
console.log("Média de [1,2,3,4]: " + analyzeNumbers("average", [1, 2, 3, 4]));  // 2.5
console.log("Global analysisType: " + analysisType);  // Ainda "sum", mostrando que o shadowing não afetou o global