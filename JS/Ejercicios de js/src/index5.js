let todosLosProductos = [];
let botonTodos = document.querySelector("#btnTodos");
let botonCaros = document.querySelector("#btnCaros");

function renderizarProductos(lista){
    catalogo.innerHTML = "";

    lista.forEach(producto => {
        const card = document.createElement("div");

        card.innerHTML = `
            <h3>${producto.nombre}</h3>
            <p>Categoria: ${producto.categoria}</p>
            <strong>$${producto.precio}</strong>
        `;

        catalogo.appendChild(card);
    });
}

async function cargarCatalogo(){
    try{
        const respuesta = await fetch("https://raw.githubusercontent.com/BDelgadoBaltazar/fullstack-python/refs/heads/main/productos.json");
        const datos = await respuesta.json();

        todosLosProductos = datos.productos;

        renderizarProductos(todosLosProductos);
    } catch(error){
        catalogo.innerHTML = "<p>Error al cargar los productos</p>";
        console.error("Ocurrio un error al traer el JSON:", error);
    }
}

cargarCatalogo();

botonTodos.addEventListener("click", function(){
    renderizarProductos(todosLosProductos);
});

botonCaros.addEventListener("click", function(){
    const productosCaros = todosLosProductos.filter(producto => producto.precio > 50000);
    renderizarProductos(productosCaros);
});