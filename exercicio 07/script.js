let n = Number(prompt("Digite um número:"));
let pares = [];
let impares = [];
let mult3 = [];
let mult4 = [];
let mult5 = [];

for (let i = n; i <= n + 1000; i++) {
    if (i % 2 === 0) pares.push(i);
    else impares.push(i);
    if (i % 3 === 0) mult3.push(i);
    if (i % 4 === 0) mult4.push(i);
    if (i % 5 === 0) mult5.push(i);
}

alert("Pares: " + pares.join(", "));
alert("Ímpares: " + impares.join(", "));
alert("Múltiplos de 3: " + mult3.join(", "));
alert("Múltiplos de 4: " + mult4.join(", "));
alert("Múltiplos de 5: " + mult5.join(", "));
