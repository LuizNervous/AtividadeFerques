let somaPares = 0;
let somaImpares = 0;

for (let i = 1; i <= 20; i++) {
    let n = Number(prompt("Digite o " + i + "º número:"));
    if (n % 2 === 0) {
        somaPares += n;
    } else {
        somaImpares += n;
    }
}

alert("Soma dos pares: " + somaPares + "\nSoma dos ímpares: " + somaImpares);
