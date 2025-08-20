// Variables globales
let carrito = [];
let total = 0;

// Elementos del DOM
const productosContainer = document.getElementById('productos-container');
const cartModal = document.getElementById('cart-modal');
const closeModal = document.querySelector('.close');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');
const contactForm = document.getElementById('contact-form');

// Cargar productos
function cargarProductos() {
    productos.forEach(producto => {
        const productoElement = document.createElement('div');
        productoElement.className = 'producto';
        productoElement.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion}</p>
            <p class="precio">$${producto.precio}</p>
            <button onclick="agregarAlCarrito(${producto.id})">Agregar al Carrito</button>
        `;
        productosContainer.appendChild(productoElement);
    });
}

// Funciones del carrito
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    if (producto) {
        carrito.push(producto);
        total += producto.precio;
        actualizarCarrito();
        mostrarNotificacion(`${producto.nombre} agregado al carrito`);
    }
}

function actualizarCarrito() {
    cartCount.textContent = carrito.length;
    cartTotal.textContent = total.toFixed(2);
    
    // Actualizar items en el modal
    cartItems.innerHTML = '';
    carrito.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <p>${item.nombre} - $${item.precio}</p>
            <button onclick="eliminarDelCarrito(${index})">Eliminar</button>
        `;
        cartItems.appendChild(itemElement);
    });
}

function eliminarDelCarrito(index) {
    const item = carrito[index];
    total -= item.precio;
    carrito.splice(index, 1);
    actualizarCarrito();
    mostrarNotificacion(`${item.nombre} eliminado del carrito`);
}

function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.textContent = mensaje;
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.remove();
    }, 2000);
}

// Event Listeners
document.querySelector('.cart-icon').addEventListener('click', () => {
    cartModal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

checkoutBtn.addEventListener('click', () => {
    if (carrito.length === 0) {
        mostrarNotificacion('El carrito está vacío');
        return;
    }
    
    mostrarNotificacion('¡Gracias por tu compra!');
    carrito = [];
    total = 0;
    actualizarCarrito();
    cartModal.style.display = 'none';
});

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    mostrarNotificacion('Mensaje enviado correctamente');
    contactForm.reset();
});

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    cargarProductos();
});
