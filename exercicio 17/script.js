let a = Number(prompt("Digite o valor de a:"));

if (a === 0) {
    alert("A equação não é do segundo grau.");
} else {
    let b = Number(prompt("Digite o valor de b:"));
    let c = Number(prompt("Digite o valor de c:"));
    let delta = (b ** 2) - (4 * a * c);

    if (delta < 0) {
        alert("A equação não possui raízes reais.");
    } else if (delta === 0) {
        let x = -b / (2 * a);
        alert("A equação possui apenas uma raiz real: " + x);
    } else {
        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);
        alert("Duas raízes reais:\nx1 = " + x1 + "\nx2 = " + x2);
    }
}
