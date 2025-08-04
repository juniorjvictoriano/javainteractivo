const productos = [
  {
    id: 1,
    nombre: "Camiseta",
    precio: 30,
    imagen: "https://via.placeholder.com/80x80?text=Camiseta"
  },
  {
    id: 2,
    nombre: "Gorra",
    precio: 20,
    imagen: "https://via.placeholder.com/80x80?text=Gorra"
  },
  {
    id: 3,
    nombre: "Zapatos",
    precio: 70,
    imagen: "https://via.placeholder.com/80x80?text=Zapatos"
  }
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function mostrarProductos() {
  const lista = document.getElementById("productList");
  lista.innerHTML = "";
  productos.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <span><strong>${p.nombre}</strong> - $${p.precio}</span>
      <input type="number" min="1" value="1" id="qty-${p.id}" style="width:60px">
      <button onclick="agregarAlCarrito(${p.id})">Agregar</button>
    `;
    lista.appendChild(div);
  });
}

function mostrarCarrito() {
  const lista = document.getElementById("cartList");
  lista.innerHTML = "";
  carrito.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}</span>
      <button onclick="quitar(${i})">Quitar</button>
    `;
    lista.appendChild(div);
  });

  const total = carrito.reduce((acc, el) => acc + el.precio * el.cantidad, 0);
  const descuento = total > 100 ? total * 0.1 : 0;
  const totalFinal = (total - descuento).toFixed(2);

  document.getElementById("totalDisplay").textContent =
    `Total: $${totalFinal} ${descuento ? `(Descuento de $${descuento.toFixed(2)} aplicado)` : ""}`;
}

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  const cantidad = parseInt(document.getElementById(`qty-${id}`).value) || 1;
  const existente = carrito.find(p => p.id === id);

  if (existente) {
    existente.cantidad += cantidad;
  } else {
    carrito.push({ ...producto, cantidad });
  }

  guardar();
}

function quitar(i) {
  carrito.splice(i, 1);
  guardar();
}

function guardar() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

mostrarProductos();
mostrarCarrito();
