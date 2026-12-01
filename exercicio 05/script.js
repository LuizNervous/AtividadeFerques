function escolherOpcao() {
    return prompt(
        "Opções de pagamento:\n" +
        "a) À vista com 10% de desconto\n" +
        "b) Em 2 vezes (preço da etiqueta)\n" +
        "c) De 3 até 10 vezes com 3% de juros ao mês (acima de R$ 100,00)\n" +
        "Escolha a opção (a, b ou c):"
    ).toLowerCase();
}

function opcaoA(total) {
    let valor = total * 0.90;
    alert("Total à vista: R$ " + valor.toFixed(2));
}

function opcaoB(total) {
    let parcela = total / 2;
    alert("2x de R$ " + parcela.toFixed(2) + " (Total: R$ " + total.toFixed(2) + ")");
}

function opcaoC(total) {
    if (total <= 100) {
        alert("Opção válida somente para compras acima de R$ 100,00.");
        return;
    }
    let parcelas = Number(prompt("Número de parcelas (3 a 10):"));
    let totalFinal = total * Math.pow(1.03, parcelas);
    let valorParcela = totalFinal / parcelas;
    alert(parcelas + "x de R$ " + valorParcela.toFixed(2) + " (Total: R$ " + totalFinal.toFixed(2) + ")");
}

let total = Number(prompt("Digite o total gasto:"));
let opcao = escolherOpcao();

if (opcao === "a") {
    opcaoA(total);
} else if (opcao === "b") {
    opcaoB(total);
} else if (opcao === "c") {
    opcaoC(total);
} else {
    alert("Opção inválida.");
}
