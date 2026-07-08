export class ClienteTablaService {

    async obtenerClientes(){

        const respuesta = await fetch("/api/clientes");
        return await respuesta.json();

    }

    mostrarClientes(clientes){

    const tabla = document.getElementById("tablaClientes");

    tabla.innerHTML = "";

    clientes.forEach(cliente => {

        tabla.innerHTML += `
        <tr>

            <td>${cliente.id_cliente}</td>

            <td>
                <div class="foto">
                    <i class="bi bi-person-fill"></i>
                </div>
            </td>

            <td>${cliente.nombre}</td>

        <td>

            <div class="contenedorEstado">

                <select class="estado" data-id="${cliente.id_cliente}">

                    <option value="Activo" ${cliente.estado_plan==="Activo"?"selected":""}>Activo</option>

                    <option value="Suspendido" ${cliente.estado_plan==="Suspendido"?"selected":""}>Suspendido</option>

                    <option value="Vencido" ${cliente.estado_plan==="Vencido"?"selected":""}>Vencido</option>

                </select>

                <i class="bi bi-chevron-down flechaEstado"></i>

            </div>
        </td>

            <td>${cliente.genero}</td>

            <td>
                <button class="btnRutina" data-id="${cliente.id_cliente}">Rutina</button>
            </td>

            <td>
                <textarea class="descripcion" readonly>${cliente.descripcion ?? "Sin rutina"}</textarea>
            </td>
            <td>
                <button
                        class="btnEliminar"
                        data-id="${cliente.id_cliente}">

                        <i class="bi bi-trash-fill"></i>
                </button>
           </td>
        </tr>
        `;

    });

}
}
