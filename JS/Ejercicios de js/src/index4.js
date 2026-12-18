const IVA = 0.21;

class Producto{
    constructor(nombre, precio){
        this.nombre = nombre;
        this.precio = precio;
    }

    obtenerDetalle(){
        return "Detalle: " + this.nombre + " - " + "$" + this.precio;
    }
}

let producto1 = new Producto("Monitor", 150000);
let producto2 = new Producto("Teclado", 75000);
let producto3 = new Producto("Mouse", 15000);

const carrito = [];

carrito.push(producto1);
carrito.push(producto2);
carrito.push(producto3);

function calcularTotalConIVA(listaProductos){
    let subtotal = 0;

    for(let i = 0; i < listaProductos.length; i++){
        subtotal += listaProductos[i].precio;
    }
    
    const total = subtotal + (subtotal * IVA);
    return total;
}

for(let i = 0; i < carrito.length; i++){
    console.log(carrito[i].obtenerDetalle());
}

const totalAPagar = calcularTotalConIVA(carrito);
console.log(`Total a pagar (con IVA): $${totalAPagar}`);