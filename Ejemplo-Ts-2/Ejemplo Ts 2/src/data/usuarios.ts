import { Usuario } from "../models/usuario";
import { Rol } from "../models/rol";

export const usuarios: Usuario[] = [
  {
    id: 1,
    nombre: "Eduardo",
    correo: "jaquino-2025171@gmail.com",
    contraseña: "122",
    edad: 20,
    rol: Rol.ADMIN,
    estado: "activo"
  },

  {
    id: 2,
    nombre: "Ana",
    correo: "jaquino-2025171@gmail.com",
    contraseña: "122",
    edad: 22,
    rol: Rol.USER,
    estado: "inactivo"
  },
  {
    id: 3,
    nombre: "Emilio",
    correo: "jaquino-2025171@gmail.com",
    contraseña: "122",
    edad: 24,
    rol: Rol.USER,
    estado: "nulo"
  }


];