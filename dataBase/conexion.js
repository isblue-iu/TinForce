import mysql from "mysql2";
import { ConexionSingleton } from "./ConexionSingleton.js";

const configuracion = new ConexionSingleton()

export const conexion = mysql.createConnection(
    configuracion.configuracion
);

conexion.connect((error) => {

    if (error){
        console.log("Error al conectar con MYSQL");
        console.log(error);
        return;
    }

    console.log("Conectando a MYSQL");
});