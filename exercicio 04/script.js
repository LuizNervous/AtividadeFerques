let v1 = Number(prompt("Digite o primeiro valor:"));
let op = prompt("Digite o operador (+, -, *, /):");
let v2 = Number(prompt("Digite o segundo valor:"));
let res;

if (op === "+") {
    res = v1 + v2;
} else if (op === "-") {
    res = v1 - v2;
} else if (op === "*") {
    res = v1 * v2;
} else if (op === "/") {
    res = v1 / v2;
}

alert(v1 + " " + op + " " + v2 + " = " + res);
