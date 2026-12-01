let cotacao = Number(prompt("Digite a cotação do dólar (R$):"));
let dolares = Number(prompt("Digite a quantidade de dólares (US$):"));
let reais = dolares * cotacao;

alert("Valor em reais: R$ " + reais.toFixed(2));
