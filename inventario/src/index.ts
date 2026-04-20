class Producto {
    
    constructor(
        public id: number,
        public nombre: string,
        public precio: number,
        public stock: number
    ) {}

}

class Inventario {
    private productos: Producto[] = [];
    agregar(producto: Producto): void {
        this.productos.push(producto);
    }

    buscarPorNombre(nombre: string): Producto[] {
        return this.productos.filter(
            producto => producto.nombre === nombre
        );
    }

    listarTodos(): Producto[] {
        return this.productos;
    }

    calcularValorTotal(): number {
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

console.log(
    "Valor total:",
    inventario.calcularValorTotal()
);