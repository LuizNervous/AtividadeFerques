let n = Number(prompt("Digite um número:"));
let tabuada = "";

if (n > 0) {
    for (let i = 1; n * i < 1000; i++) {
        tabuada += n + " x " + i + " = " + (n * i) + "\n";
    }
    alert(tabuada);
} else {
    alert("Digite um número maior que zero.");
}
