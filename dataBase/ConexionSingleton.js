export class ConexionSingleton {
    constructor(){
        if (ConexionSingleton.instancia){
            return ConexionSingleton.instancia;
        }

        this.configuracion = {
            host: "localhost",
            user: "root",
            password: "123Qwert+-*",
            database: "tinforce",
            port: 3306
        };

        ConexionSingleton.instancia = this;
    }
}