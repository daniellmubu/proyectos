const boton = document.querySelector('button');
const color = document.getElementById('color');

function generarHex() {
    let hex = "#";
    const caracteres = "0123456789ABCDEF";
    for (let i = 0; i < 6; i++) {
        hex += caracteres[Math.floor(Math.random() * 16)];
    }
    return hex;
}

boton.addEventListener("click", () => {
    const colorArriba = generarHex();
    const colorAbajo = generarHex();

    // Aplica los colores a la pantalla dividida
    document.body.style.background = `linear-gradient(${colorArriba} 50%, ${colorAbajo} 50%)`;

    // Muestra los códigos en pantalla
    textoColor.textContent = `${colorArriba} - ${colorAbajo}`;
});
