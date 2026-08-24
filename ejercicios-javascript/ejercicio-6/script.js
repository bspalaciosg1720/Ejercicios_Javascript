function convertirAMeses(edad) {
    return edad * 12;
}

let edad = parseFloat(
    prompt("Ingrese su edad en años:")
);
let meses = convertirAMeses(edad);

document.getElementById("resultado").innerHTML = `
    <p>Edad en años: ${edad}</p>
    <p>Edad en meses: ${meses}</p>
`;
