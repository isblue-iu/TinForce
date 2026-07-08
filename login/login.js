import { Administrador } from "./Administrador.js";
import { LoginService } from "./LoginService.js";


document.addEventListener("DOMContentLoaded", () => {

    const administrador = new Administrador(
        "admin@gmail.com",
        "12345"
    );

    const loginService = new LoginService();

    const formulario = document.getElementById("formLogin");

    formulario.addEventListener("submit", (e) => {

        e.preventDefault();

        const usuario = document.getElementById("correo").value;
        const contraseña = document.getElementById("password").value;

        const acceso = loginService.iniciarSesion(
            administrador,
            usuario,
            contraseña
        );

        if (acceso) {

            window.location.href = "../clientes/registrar.html";

        } else {

            alert("Usuario o contraseña incorrectos");

        }

    });

});