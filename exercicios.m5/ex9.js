// Declaração das funções de conversão
function toFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function toCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5/9;
}

// Chamadas de teste
console.log("20°C em Fahrenheit: " + toFahrenheit(20));  // 68
console.log("68°F em Celsius: " + toCelsius(68));      // 20