let salario = Number(prompt("Digite o salário:"));
let tempo = Number(prompt("Digite o tempo de serviço (em anos):"));
let bonus;

if (tempo >= 6) {
    bonus = salario * 0.20;
} else {
    bonus = salario * 0.10;
}

alert("Valor do bônus: R$ " + bonus.toFixed(2));
