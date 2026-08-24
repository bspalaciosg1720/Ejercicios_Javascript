function convertirAFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

let celsius = parseFloat(
    prompt("Ingrese la temperatura en grados Celsius:")
);
let fahrenheit = convertirAFahrenheit(celsius);

document.getElementById("resultado").innerHTML = `
    <p>Temperatura en Celsius: ${celsius} °C</p>
    <p>Temperatura en Fahrenheit: ${fahrenheit} °F</p>
`;
