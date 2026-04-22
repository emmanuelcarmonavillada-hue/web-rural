const boton = document.getElementById("btnBienvenida");
const mensaje = document.getElementById("mensaje");
const formulario = document.getElementById("formulario");
const respuesta = document.getElementById("respuesta");

boton.addEventListener("click", function () {
    mensaje.textContent =
        "Bienvenido a nuestra comunidad rural, aquí trabajamos con amor, respeto por la naturaleza y orgullo por nuestras raíces.";
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const comentario = document.getElementById("comentario").value.trim();

    if (nombre === "" || correo === "" || comentario === "") {
        respuesta.textContent = "Por favor, llena todos los campos antes de enviar.";
        respuesta.style.color = "#b00020";
        return;
    }

    respuesta.textContent = `Gracias, ${nombre}. Tu mensaje fue enviado correctamente.`;
    respuesta.style.color = "#2f6f45";

    document.getElementById("nombre").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("comentario").value = "";
});
