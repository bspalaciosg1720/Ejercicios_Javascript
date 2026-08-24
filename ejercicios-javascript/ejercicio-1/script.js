function calcularAreaTriangulo(base, altura) {
    return (base * altura) / 2;
}

let base = parseFloat(prompt("Ingrese la base del triángulo:"));
let altura = parseFloat(prompt("Ingrese la altura del triángulo:"));
let area = calcularAreaTriangulo(base, altura);

document.getElementById("resultado").innerHTML = `
    <p>Base: ${base}</p>
    <p>Altura: ${altura}</p>
    <p>Área del triángulo: ${area}</p>
`;
