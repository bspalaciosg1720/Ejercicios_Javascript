function calcularArea(base, altura) {
    return base * altura;
}

function calcularPerimetro(base, altura) {
    return 2 * (base + altura);
}

let base = parseFloat(prompt("Ingrese la base del rectángulo:"));
let altura = parseFloat(prompt("Ingrese la altura del rectángulo:"));
let area = calcularArea(base, altura);
let perimetro = calcularPerimetro(base, altura);

document.getElementById("resultado").innerHTML = `
    <p>Base: ${base}</p>
    <p>Altura: ${altura}</p>
    <p>Área: ${area}</p>
    <p>Perímetro: ${perimetro}</p>
`;
