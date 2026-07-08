export class EstadoPlan{

    async actualizarEstado(id, estado){

        await fetch(`/api/clientes/${id}/estado`,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                estado
            })

        });

    }

}