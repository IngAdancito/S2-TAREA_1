const formulario = document.getElementById("formulario-registro");
const mensajeResultado = document.getElementById("mensaje-resultado");
const botonInfo = document.getElementById("btn-mostrar-info");
const seccionInfo = document.getElementById("informacion");


botonInfo.addEventListener("click", () => {
    seccionInfo.classList.toggle("oculto");
    const estaOculto = seccionInfo.classList.contains("oculto");
    botonInfo.textContent = estaOculto
        ? "Mostrar más información"
        : "Ocultar información";
});


formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    limpiarErrores();

    const nombre = document.getElementById("nombre");
    const correo = document.getElementById("correo");
    const contrasena = document.getElementById("contrasena");
    const edad = document.getElementById("edad");
    const fechaNacimiento = document.getElementById("fecha-nacimiento");
    const carrera = document.getElementById("carrera");
    const terminos = document.getElementById("terminos");
    const generoSeleccionado = formulario.querySelector(
        "input[name='genero']:checked"
    );

    const errores = [];

    if (nombre.value.trim().length < 3) {
        marcarError(nombre);
        errores.push("El nombre debe tener al menos 3 caracteres.");
    }

    if (!validarCorreo(correo.value.trim())) {
        marcarError(correo);
        errores.push("El correo electrónico no es válido.");
    }

    if (contrasena.value.length < 6) {
        marcarError(contrasena);
        errores.push("La contraseña debe tener al menos 6 caracteres.");
    }

    const edadNumero = Number(edad.value);
    if (!edadNumero || edadNumero < 15 || edadNumero > 99) {
        marcarError(edad);
        errores.push("La edad debe estar entre 15 y 99 años.");
    }

    if (!fechaNacimiento.value) {
        marcarError(fechaNacimiento);
        errores.push("Debes ingresar tu fecha de nacimiento.");
    }

    if (!carrera.value) {
        marcarError(carrera);
        errores.push("Selecciona una carrera.");
    }

    if (!generoSeleccionado) {
        errores.push("Selecciona un género.");
    }

    if (!terminos.checked) {
        errores.push("Debes aceptar los términos y condiciones.");
    }

    if (errores.length > 0) {
        mostrarMensaje(errores.join(" "), "error");
        return;
    }

    mostrarMensaje(
        `¡Registro exitoso! Bienvenido(a), ${nombre.value.trim()}.`,
        "exito"
    );
    formulario.reset();
});


function validarCorreo(valor) {
    const expresion = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expresion.test(valor);
}

function marcarError(elemento) {
    elemento.classList.add("error");
    elemento.addEventListener(
        "input",
        () => elemento.classList.remove("error"),
        { once: true }
    );
}

function limpiarErrores() {
    const camposConError = formulario.querySelectorAll(".error");
    camposConError.forEach((campo) => campo.classList.remove("error"));
    mensajeResultado.className = "mensaje";
    mensajeResultado.textContent = "";
}

function mostrarMensaje(texto, tipo) {
    mensajeResultado.textContent = texto;
    mensajeResultado.className = `mensaje ${tipo}`;
    mensajeResultado.scrollIntoView({ behavior: "smooth", block: "center" });
}
