"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Producto {
    id;
    nombre;
    precio;
    stock;
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
}
class Inventario {
    productos = [];
    agregar(producto) {
        this.productos.push(producto);
    }
    buscarPorNombre(nombre) {
        return this.productos.filter(producto => producto.nombre === nombre);
    }
    listarTodos() {
        return this.productos;
    }
    calcularValorTotal() {
        let total = 0;
        this.productos.forEach(producto => {
            total += producto.precio * producto.stock;
        });
        return total;
    }
}
const inventario = new Inventario();
inventario.agregar(new Producto(1, "Mouse", 50000, 2));
inventario.agregar(new Producto(2, "Teclado", 80000, 1));
console.log(inventario.listarTodos());
console.log("Valor total:", inventario.calcularValorTotal());
//# sourceMappingURL=index.js.map