export class ClienteService {

    async registrarCliente(cliente) {

        const respuesta = await fetch("/api/clientes", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(cliente)

        });

        const resultado = await respuesta.json();

        alert(resultado.mensaje);

        if (resultado.ok) {

            window.location.href = "../admin/admin.html";

        }

    }

}