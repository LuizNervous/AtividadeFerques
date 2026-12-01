let n = Number(prompt("Digite um número maior que zero:"));
let opcao = prompt("Escolha: pares, impares ou multiplos6").toLowerCase();
let lista = [];

for (let i = 1; i <= n; i++) {
    if (opcao === "pares" && i % 2 === 0) lista.push(i);
    if (opcao === "impares" && i % 2 !== 0) lista.push(i);
    if (opcao === "multiplos6" && i % 6 === 0) lista.push(i);
}

if (lista.length > 0) {
    alert(lista.join(", "));
} else {
    alert("Para esse grupo de números não foi possível apresentar os valores.");
}
