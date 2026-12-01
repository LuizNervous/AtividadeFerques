let c1 = prompt("Digite a sua nota do primeiro trimestre (A, B, C ou D):").toUpperCase().trim();
let c2 = prompt("Digite a sua nota do segundo trimestre (A, B, C ou D):").toUpperCase().trim();
let c3 = prompt("Digite a sua nota do terceiro trimestre (A, B, C ou D):").toUpperCase().trim();

const f = Number(prompt("Digite a sua frequência (%):"));

const valores = { A: 3, B: 2, C: 1, D: 0 };

c1 = valores[c1] ?? 0;
c2 = valores[c2] ?? 0;
c3 = valores[c3] ?? 0;

const peso1 = 1;
const peso2 = 2;
const peso3 = 3;
const somaPesos = peso1 + peso2 + peso3;

const mediaPonderada = ((c1 * peso1) + (c2 * peso2) + (c3 * peso3)) / somaPesos;

const mediaMinima = 1.5;

if (f >= 75 && mediaPonderada >= mediaMinima) {
    alert(`APROVADO!\nMédia: ${mediaPonderada.toFixed(2)}\nFrequência: ${f}%`);
} else {
    alert(`REPROVADO!\nMédia: ${mediaPonderada.toFixed(2)}\nFrequência: ${f}%`);
}