export class LoginService {
    iniciarSesion(administrador, usuario, contraseña){
        return(
            administrador.usuario === usuario &&
            administrador.contraseña === contraseña
        );
    }
}