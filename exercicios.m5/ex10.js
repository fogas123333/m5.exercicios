// Declaração da função getMax
function getMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Chamada de teste (exemplo implícito)
console.log("Maior em [3, 7, 2, 9]: " + getMax([3, 7, 2, 9]));  // 9