import { ClienteBasico } from "./clienteBasico.js"
import { ClientePremium } from "./clientePremium.js"

export class ClienteFactory{

    constructor(){

        this.clientesRegistrados = {}

    }

    registrarCliente(tipo, ClaseCliente){

        this.clientesRegistrados[tipo] = ClaseCliente

    }

    crearInstanciaCliente(tipo, datos){

        const claseCliente = this.clientesRegistrados[tipo]

        if(!claseCliente){

            throw new Error("El tipo de cliente no existe")

        }

        return new claseCliente(datos)

    }

}