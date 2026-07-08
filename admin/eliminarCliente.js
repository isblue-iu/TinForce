export class EliminarCliente{

    async eliminar(id){

        const respuesta = confirm("¿Desea eliminar este cliente?");

        if(!respuesta){
            return false;
        }

        await fetch(`/api/clientes/${id}`,{
            method:"DELETE"
        });

        return true;

    }

}