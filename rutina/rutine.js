import { RutineModal } from "./rutineModal.js";
import { RutineService } from "./rutineService.js";

document.addEventListener("DOMContentLoaded", () => {

    const modal = new RutineModal();
    const servicio = new RutineService();

    document.addEventListener("click", (e) => {

        const boton = e.target.closest(".btnRutina");

        if (boton) {

            const idCliente = boton.dataset.id;
            modal.abrir(idCliente);

        }

    });

    const formulario = document.getElementById("formRutina");

    formulario.addEventListener("submit", async (e) => {

        e.preventDefault();

        const datos = {

            idCliente: modal.idCliente,

            peso: document.getElementById("peso").value,

            altura: document.getElementById("altura").value,

            objetivo: document.getElementById("objetivo").value,

            nivel: document.getElementById("nivel").value,

            disponibilidad: document.getElementById("disponibilidad").value,

            duracion: document.getElementById("duracion").value

        };

        const respuesta = await servicio.registrarRutina(datos);

        alert(respuesta.mensaje);

        formulario.reset();

        modal.cerrar();

    });

});