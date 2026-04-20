"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UsuarioService {
    usuarios = [];
    crear(usuario) {
        this.usuarios.push(usuario);
    }
    desactivar(id) {
        const usuario = this.usuarios.find(u => u.id === id);
        if (usuario) {
            usuario.activo = false;
        }
    }
    listarActivos() {
        return this.usuarios.filter(usuario => usuario.activo);
    }
}
const servicio = new UsuarioService();
servicio.crear({
    id: 1,
    nombre: "Julian",
    correo: "julian@gmail.com",
    activo: true
});
servicio.crear({
    id: 2,
    nombre: "david",
    correo: "david@gmail.com",
    activo: true
});
servicio.desactivar(1);
console.log(servicio.listarActivos());
//# sourceMappingURL=index.js.map