const animales = document.querySelectorAll(".animales");

animales.forEach(animal => {
    animal.addEventListener("click", () => {


        const tipo = animal.innerText.toLowerCase();

        switch(tipo) {
            case "perros":
                document.body.style.backgroundImage = "url('Imagenes/perros.jpg')";
                break;
            case "gatos":
                document.body.style.backgroundImage = "url('Imagenes/gatos.jpg')";
                break;
            case "hamsters":
                document.body.style.backgroundImage = "url('Imagenes/hamster.avif')";
                break;
            case "conejos":
                document.body.style.backgroundImage = "url('Imagenes/conejos.jpg')";
                break;
        }

    });
});
