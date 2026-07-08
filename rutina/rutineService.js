export class RutineService {

    async registrarRutina(datos) {

        const respuesta = await fetch("/api/rutinas", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datos)

        });

        return await respuesta.json();

    }

}