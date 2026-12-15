// Datos iniciales de la compra
const precioProducto = 12000;
let cantidad = 3;
const esClienteFrecuente = true;
const tieneCupon = false;

// Calculos aritmeticos
let subtotal = precioProducto * cantidad;
console.log(subtotal);

let totalFinal;

// Evaluacion de descuento (if / else)
if((subtotal >= 30000) && (esClienteFrecuente || tieneCupon)){
    const descuento = subtotal * 0.15;
    totalFinal = subtotal - descuento;
    console.log("Descuento del 15% aplicado");
}
else{
    totalFinal = subtotal;
    console.log("No aplica descuento");
}

// Evaluacion de envio gratis (if / else if / else)
if(totalFinal >= 25000){
    console.log("Tenes envio GRATIS");
}
else if(esClienteFrecuente){
    console.log("Tenes envio con 50% de descuento ($1500)");
}
else{
    console.log("Costo de envio estandar: $3000");
}

console.log("Total a pagar: ", totalFinal);