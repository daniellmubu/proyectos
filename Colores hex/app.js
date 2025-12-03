const boton = document.querySelector('button');
const color = document.getElementById('color');
const colorArriba = document.getElementById('arriba')
const colorAbajo = document.getElementById('abajo')


function randomHexColorGenerator() {
    let digitos = '0123456789abcdef';
    let colorHex = '#'

    for (let i = 0; i < 6; i++) {
        let indiceAleatotio = Math.floor(Math.random() *16)
        colorHex += digitos[indiceAleatotio]
    }
    return colorHex;
}

boton.addEventListener('click', function() {
    colorArriba.style.backgroundColor = colorAbajo.style.backgroundColor
    let colorAleatorio = randomHexColorGenerator()
    color.textContent = colorAleatorio
    colorAbajo.style.backgroundColor = colorAleatorio
})
