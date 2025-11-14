const url = "https://fakestoreapi.com/products";
let carrito = [];
let arrayProductos = [];

const contenedorProductos = document.querySelector(".contenedor-productos");
const contadorCarrito = document.querySelector(".total-productos-carrito");
contadorCarrito.textContent = carrito.length;

async function getProductos() {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data
  } catch (error) {
    console.error(error);
  }
}

// clase Producto
class Producto {
  constructor(id, nombre, precio, categoria, descripcion) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.categoria = categoria;
    this.descripcion = descripcion;
  }

  mostrarInformacion() {
    return `id: ${this.id}, nombre: ${this.nombre}, precio: ${this.precio}, categoria: ${this.categoria}`;
  }
}

// para crear las tarjetas con los productos y porder mostrarlos en la interfaz a los usuarios
const mostrarProducto = (listaProductos) => {
  listaProductos.forEach(producto => {
    // destructuración
    const { id, nombre, precio, categoria, descripcion, imagen } = producto;
    
    // card
    const card = document.createElement("div");
    card.classList.add("card", "mb-3", "mx-2", "col-12");
    card.style.maxWidth = "540px";
    
    //row
    const divRow = document.createElement("div");
    divRow.classList.add("row", "g-0")

    // contenedor imagen
    const divImg = document.createElement("div");
    divImg.classList.add("col-4");

    // imagen
    const img = document.createElement("img");
    img.src = imagen;
    img.alt = `Producto ${id}`;
    img.classList.add("img-fluid", "rounded-start");
    img.style.maxHeight = "250px";

    divImg.appendChild(img);
    divRow.appendChild(divImg);

    const divContenido = document.createElement("div");
    divContenido.classList.add("col-8");

    // card-body
    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body");

    // contenedor nombre
    const divNombre = document.createElement("div");
    divNombre.classList.add("overflow-auto");

    // nombre
    const titulo = document.createElement("h5");
    titulo.classList.add("card-title");
    titulo.textContent = nombre;
    titulo.style.height = "60px";

    divNombre.appendChild(titulo);
    cardBody.appendChild(divNombre);

    // cntenedor descripción
    const divDescripcion = document.createElement("div");
    divDescripcion.classList.add("overflow-auto");
    divDescripcion.style.height = "75px";

    // descripción
    const textoDescripcion = document.createElement("p");
    textoDescripcion.classList.add("card-text");
    textoDescripcion.textContent = descripcion;    
    
    divDescripcion.appendChild(textoDescripcion);
    cardBody.appendChild(divDescripcion);

    // categoría
    const textoCategoria = document.createElement("p");
    textoCategoria.classList.add("card-text", "fst-italic", "fw-bold", "text-center", "my-4");
    textoCategoria.textContent = `Categoría - ${categoria}`; 
    
    cardBody.appendChild(textoCategoria);

    // contenedor botón y precio    
    const comprar = document.createElement("div");
    comprar.classList.add("d-flex", "flex-column-reverse", "flex-md-row", "g-10", "justify-content-between", "align-items-center", "px-3")
    
    // botón agregarProducto
    const botonAgregarProducto = document.createElement("button");
    botonAgregarProducto.type = "button";
    botonAgregarProducto.classList.add("btn", "btn-success", "fw-bold");
    botonAgregarProducto.textContent = "Añadir al carrito";
    botonAgregarProducto.addEventListener("click", handleAgregarProductos);

    comprar.appendChild(botonAgregarProducto);

    // precio
    const precioTotal = document.createElement("p");
    precioTotal.classList.add("text-success", "fw-bold", "fs-5", "my-auto");
    precioTotal.textContent = `$${precio}`;

    comprar.appendChild(precioTotal);
    cardBody.appendChild(comprar);
    
    divContenido.appendChild(cardBody);
    divRow.appendChild(divContenido);

    card.append(divRow);
    contenedorProductos.appendChild(card);
  })
}

// obtiene los productos retornados por la llamada a la API y crea instancias de la clase Producto a partir de ellos, también invoca a la función mostrarProducto() para poder mostrarlos en la interfaz
const cargarProductos = async () => {
  let productos = await getProductos();

  productos.forEach(productoApi => {
    // destructuración
    const { id, title, price, category, description, image } = productoApi;
    
    let producto = new Producto();
    producto.id = id;
    producto.nombre = title;
    producto.precio = price;
    producto.categoria = category;
    producto.descripcion = description;
    // se agrega adicionalmente el atributo imagen al objeto Producto para poder mostrar las imágenes que provee la API
    producto.imagen = image;
    arrayProductos.push(producto);
  })
  mostrarProducto(arrayProductos);
}

// permite agregar productos al carrito en el formato del Objeto Producto
const handleAgregarProductos = async (event) => {
  const target = await event.target;
  const cardBody = await target.closest(".card-body");
  const nombreProducto = cardBody.childNodes[0].textContent;
  arrayProductos.forEach(producto => {
    if (producto.nombre === nombreProducto) {
      carrito.push(producto);
    }
  });
  // refleja la cantidad de productos agregados al carrito en el contador que está junto al ícono del carrito de compras
  contadorCarrito.textContent = carrito.length;
}

cargarProductos();