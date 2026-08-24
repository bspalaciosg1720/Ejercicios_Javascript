function calcularPromedio(numero1, numero2, numero3) {
    return (numero1 + numero2 + numero3) / 3;
}

let numero1 = parseFloat(prompt("Ingrese el primer número:"));
let numero2 = parseFloat(prompt("Ingrese el segundo número:"));
let numero3 = parseFloat(prompt("Ingrese el tercer número:"));
let promedio = calcularPromedio(
    numero1,
    numero2,
    numero3
);

document.getElementById("resultado").innerHTML = `
    <p>Primer número: ${numero1}</p>
    <p>Segundo número: ${numero2}</p>
    <p>Tercer número: ${numero3}</p>
    <p>Promedio: ${promedio}</p>
`;
