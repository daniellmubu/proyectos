const boton = document.querySelector('button');
const color = document.getElementById('color');

function generarColorHex() {
    const letras = "0123456789ABCDEF";
    let hex = "#";

    for (let i = 0; i < 6; i++) {
        hex += letras[Math.floor(Math.random() * 16)];
    }

    return hex;
}

boton.addEventListener('click', () => {
    const nuevoColor = generarColorHex();
    document.body.style.backgroundColor = nuevoColor;
    color.textContent = nuevoColor; 
});