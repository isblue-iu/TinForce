import { ClienteFactory } from "./clienteFactory.js";
import { ClienteBasico } from "./clienteBasico.js";
import { ClientePremium } from "./clientePremium.js";
import { ClienteService } from "./clienteService.js";

document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("formCliente");

    const fabrica = new ClienteFactory();
    const clienteService = new ClienteService();

    // Registrar los tipos de cliente
    fabrica.registrarCliente("basico", ClienteBasico);
    fabrica.registrarCliente("premium", ClientePremium);

    formulario.addEventListener("submit", (e) => {

        e.preventDefault();

        const datos = {

            nombre: document.getElementById("nombre").value,
            dni: document.getElementById("dni").value,
            telefono: document.getElementById("telefono").value,
            email: document.getElementById("email").value,
            fechaNacimiento: document.getElementById("fechaNacimiento").value,
            genero: document.getElementById("genero").value,
            sede: document.getElementById("sede").value,
            plan: document.getElementById("plan").value

        };

        const cliente = fabrica.crearInstanciaCliente(
            datos.plan,
            datos
        );

        clienteService.registrarCliente(cliente);

    });

    //Registar usuario

        const flecha = document.getElementById("flechaPerfil");
        const menu = document.getElementById("menuAdmin");
        const salir = document.getElementById("btnSalir");

        flecha.addEventListener("click", (e) => {

            e.stopPropagation();

            menu.style.display =
                menu.style.display === "block" ? "none" : "block";

        });

        document.addEventListener("click", (e) => {

            if (!e.target.closest(".perfil")) {

                menu.style.display = "none";

            }

        });

        salir.addEventListener("click", () => {

            window.location.href = "../login/login.html";

        });

});