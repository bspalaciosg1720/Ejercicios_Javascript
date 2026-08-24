function intercambiarValores(a, b) {
    let auxiliar = a;
    a = b;
    b = auxiliar;
    return {
        a: a,
        b: b
    };
}

let a = parseFloat(prompt("Ingrese el valor de A:"));
let b = parseFloat(prompt("Ingrese el valor de B:"));
let valorOriginalA = a;
let valorOriginalB = b;
let resultado = intercambiarValores(a, b);

document.getElementById("resultado").innerHTML = `
    <h2>Valores originales</h2>
    <p>A = ${valorOriginalA}</p>
    <p>B = ${valorOriginalB}</p>
    <h2>Valores intercambiados</h2>
    <p>A = ${resultado.a}</p>
    <p>B = ${resultado.b}</p>
`;
