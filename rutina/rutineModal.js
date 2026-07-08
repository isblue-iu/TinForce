export class RutineModal {

    constructor() {

        this.modal = document.getElementById("modalRutina");
        this.btnCerrar = document.getElementById("cerrarModal");

        this.btnCerrar.addEventListener("click", () => {

            this.cerrar();

        });

        this.modal.addEventListener("click", (e) => {

            if (e.target === this.modal) {

                this.cerrar();

            }

        });

    }

    abrir(idCliente) {

        this.idCliente = idCliente;
        this.modal.style.display = "flex"
        
    }

    cerrar() {

        this.modal.style.display = "none";

    }

}