import { ClienteTablaService } from "./clienteTablaService.js";
import { EstadoPlan } from "./estadoPlan.js";
import { EliminarCliente } from "./eliminarCliente.js";

document.addEventListener("DOMContentLoaded", async () => {

    const servicio = new ClienteTablaService();

    const clientes = await servicio.obtenerClientes();

    servicio.mostrarClientes(clientes);

    /*==========================
    ESTADO DEL PLAN
    ==========================*/

    const estadoPlan = new EstadoPlan();

    document.querySelectorAll(".estado").forEach(select => {

        cambiarColor(select);

        select.addEventListener("change", async () => {

            cambiarColor(select);

            await estadoPlan.actualizarEstado(
                select.dataset.id,
                select.value
            );

        });

    });

    /*==========================
    ELIMINAR CLIENTE
    ==========================*/

    const eliminar = new EliminarCliente();

    document.querySelectorAll(".btnEliminar").forEach(boton => {

        boton.addEventListener("click", async () => {

            const eliminado = await eliminar.eliminar(
                boton.dataset.id
            );

            if (eliminado) {

                location.reload();

            }

        });

    });

    /*==========================
    MENÚ ADMINISTRADOR
    ==========================*/

    const flecha = document.getElementById("flechaPerfil");
    const menu = document.getElementById("menuAdmin");
    const cerrarSesion = document.getElementById("btnSalir");

    flecha.addEventListener("click", (e) => {

        e.stopPropagation();

        if (menu.style.display === "block") {

            menu.style.display = "none";

        } else {

            menu.style.display = "block";

        }

    });

    document.addEventListener("click", (e) => {

        if (!e.target.closest(".perfil")) {

            menu.style.display = "none";

        }

    });

    cerrarSesion.addEventListener("click", () => {

        window.location.href = "../login/login.html";

    });

});

/*==========================
COLORES ESTADO
==========================*/

function cambiarColor(select) {

    switch (select.value) {

        case "Activo":

            select.style.backgroundColor = "#4CAF50";
            select.style.color = "white";
            break;

        case "Suspendido":

            select.style.backgroundColor = "#9E9E9E";
            select.style.color = "white";
            break;

        case "Vencido":

            select.style.backgroundColor = "#E53935";
            select.style.color = "white";
            break;

    }

}
