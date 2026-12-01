let termo = Number(prompt("Digite o primeiro termo:"));
let razao = Number(prompt("Digite a razão:"));
let pg = [];

for (let i = 0; i < 30; i++) {
    pg.push(termo);
    termo *= razao;
}

alert("PG (30 termos):\n" + pg.join(", "));
