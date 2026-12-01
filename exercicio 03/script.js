let n1 = Number(prompt("Digite o primeiro número:"));
let n2 = Number(prompt("Digite o segundo número:"));

let soma = n1 + n2;
let prod = n1 * (n2 ** 2);
let quad1 = n1 ** 2;
let raiz = Math.sqrt((n1 ** 2) + (n2 ** 2));
let seno = Math.sin(n1 - n2);

alert(
    "a) Soma: " + soma +
    "\nb) Produto do 1º pelo quadrado do 2º: " + prod +
    "\nc) Quadrado do 1º: " + quad1 +
    "\nd) Raiz da soma dos quadrados: " + raiz +
    "\ne) Seno da diferença: " + seno
);
