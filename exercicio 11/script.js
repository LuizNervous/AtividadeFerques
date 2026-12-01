let cont = 0;

for (let i = 1; i <= 50; i++) {
    let n = Number(prompt("Digite o " + i + "º número:"));
    if (n >= 30 && n <= 90) {
        cont++;
    }
}

alert("Números entre 30 e 90: " + cont);
