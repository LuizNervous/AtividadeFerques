let n = Number(prompt("Digite um número:"));
let pares = [];
let impares = [];

for (let i = n; i <= n + 100; i++) {
    if (i % 2 === 0) {
        pares.push(i);
    } else {
        impares.push(i);
    }
}

alert("Pares: " + pares.join(", "));
alert("Ímpares: " + impares.join(", "));
