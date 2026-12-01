let termo = Number(prompt("Digite o primeiro termo:"));
let razao = Number(prompt("Digite a razão:"));
let pa = [];

for (let i = 0; i < 30; i++) {
    pa.push(termo);
    termo += razao;
}

alert("PA (30 termos):\n" + pa.join(", "));
