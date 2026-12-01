let frase = prompt("Digite uma frase:").toLowerCase();
let vogais = "";
let consoantes = "";

for (let i = 0; i < frase.length; i++) {
    let letra = frase[i];
    if ("aeiouáéíóúâêôãõ".includes(letra)) {
        vogais += letra;
    } else if ((letra >= "a" && letra <= "z") || letra === "ç") {
        consoantes += letra;
    }
}

alert("Vogais: " + vogais);
alert("Consoantes: " + consoantes);
