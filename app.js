const formulario = document.getElementById("formulario");
const nota = document.getElementById("nota");
const lista = document.getElementById("lista");
const mensaje = document.getElementById("mensaje");
const vacio = document.getElementById("vacio");

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = tipo;
}

function actualizarLista() {
    vacio.hidden = lista.children.length > 0;
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const texto = nota.value.trim();

    if (texto === "") {
        mostrarMensaje("Escribe una nota antes de agregarla.", "error");
        nota.focus();
        return;
    }

    const elemento = document.createElement("li");
    const contenido = document.createElement("span");

    contenido.textContent = texto;

    const boton = document.createElement("button");
    boton.textContent = "Eliminar";
    boton.className = "eliminar";
    boton.type = "button";
    boton.setAttribute("aria-label", "Eliminar nota: " + texto);

    boton.addEventListener("click", function () {
        if (confirm("¿Seguro que deseas eliminar esta nota?")) {
            elemento.remove();
            actualizarLista();
            mostrarMensaje("Nota eliminada correctamente.", "exito");
            nota.focus();
        } else {
            mostrarMensaje("Eliminación cancelada.", "info");
        }
    });

    elemento.appendChild(contenido);
    elemento.appendChild(boton);
    lista.appendChild(elemento);

    nota.value = "";
    actualizarLista();
    mostrarMensaje("Nota agregada correctamente.", "exito");
    nota.focus();
});