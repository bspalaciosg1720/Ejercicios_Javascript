function calcularCuadrado(numero) {
    return numero * numero;
}

let numero = parseFloat(
    prompt("Ingrese un número:")
);
let cuadrado = calcularCuadrado(numero);

document.getElementById("resultado").innerHTML = `
    <p>Número ingresado: ${numero}</p>
    <p>Cuadrado del número: ${cuadrado}</p>
`;
