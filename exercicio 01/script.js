let c1 = prompt("Conceito do 1º trimestre (A, B, C ou D):").toUpperCase();
let c2 = prompt("Conceito do 2º trimestre (A, B, C ou D):").toUpperCase();
let c3 = prompt("Conceito do 3º trimestre (A, B, C ou D):").toUpperCase();

let f1 = Number(prompt("Frequência do 1º trimestre (0 a 100):"));
let f2 = Number(prompt("Frequência do 2º trimestre (0 a 100):"));
let f3 = Number(prompt("Frequência do 3º trimestre (0 a 100):"));

let valores = { A: 3, B: 2, C: 1, D: 0 };
let mediaConceito = (valores[c1] + valores[c2] + valores[c3]) / 3;
let mediaFreq = (f1 + f2 + f3) / 3;

if (mediaConceito >= 1 && mediaFreq >= 75) {
    alert("Aprovado em LAEC");
} else {
    alert("Reprovado em LAEC");
}
