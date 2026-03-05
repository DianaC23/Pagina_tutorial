//sirve para que al dar clic a una imagen se haga grande.
const imagenes = document.querySelectorAll("img");
imagenes.forEach(img =>{
    img.addEventListener("click", () =>{
        img.classList.toggle("zoom");
    })
});

//Formulario
const form = document.getElementById("formulario");
const respuesta = document.getElementById("respuesta");

form.addEventListener("submit", function(e){
    e.preventDefault();
    respuesta.textContent = "Gracias por tu mensaje, te responderemos muy pronto.";
});