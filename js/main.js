// Variables globales
let carrito = [];
let total = 0;
let userPreferences = {
    lastLikedProduct: null,
    likedProducts: new Set()
};

// Cola de productos a mostrar
let productQueue = [];
let currentProductIndex = 0;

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
    // Inicializar la cola con productos aleatorios
    const productosIniciales = [...productos]
        .sort(() => Math.random() - 0.5)
        .slice(0, 10);
    
    productQueue = productosIniciales;
    
    const productosContainer = document.getElementById('productos-container');
    productosContainer.innerHTML = ''; // Limpiar el contenedor
    
    productQueue.forEach((producto, index) => {
        const productoElement = document.createElement('div');
        productoElement.className = 'producto';
        productoElement.dataset.productoId = producto.id;
        productoElement.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <div class="producto-content">
                <span class="categoria">${producto.categoria}</span>
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <p class="precio">$${producto.precio}</p>
                <div class="acciones">
                    <button onclick="agregarAlCarrito(${producto.id})" class="accion-btn">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <button class="accion-btn like-btn" onclick="manejarLike(${producto.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="accion-btn share-btn">
                        <i class="fas fa-share"></i>
                    </button>
                </div>
            </div>
        `;
        productosContainer.appendChild(productoElement);
    });
}
        productosContainer.appendChild(productoElement);
    });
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

// Sistema de recomendaciones
function obtenerProductosSimilares(producto) {
    if (!producto) return [];

    // Filtrar productos que no han sido likeados y no son el producto actual
    const productosDisponibles = productos.filter(p => 
        !userPreferences.likedProducts.has(p.id) && p.id !== producto.id
    );

    return productosDisponibles
        .map(p => {
            let puntuacion = 0;
            
            // Misma categoría
            if (p.categoria === producto.categoria) {
                puntuacion += 5;
            }
            
            // Rango de precio similar (±30%)
            const precioMin = producto.precio * 0.7;
            const precioMax = producto.precio * 1.3;
            if (p.precio >= precioMin && p.precio <= precioMax) {
                puntuacion += 3;
            }
            
            // Palabras clave similares en nombre o descripción
            const textoOriginal = `${producto.nombre} ${producto.descripcion}`.toLowerCase();
            const textoComparar = `${p.nombre} ${p.descripcion}`.toLowerCase();
            
            const palabrasOriginales = textoOriginal.split(' ');
            const palabrasComparar = textoComparar.split(' ');
            
            const palabrasComunes = palabrasOriginales.filter(palabra => 
                palabrasComparar.includes(palabra) && palabra.length > 3
            );
            
            puntuacion += palabrasComunes.length * 2;
            
            return { producto: p, puntuacion };
        })
        .filter(item => item.puntuacion > 0)
        .sort((a, b) => b.puntuacion - a.puntuacion);
}

function actualizarColaProductos() {
    // Si hay un producto que le gustó al usuario
    if (userPreferences.lastLikedProduct) {
        const similares = obtenerProductosSimilares(userPreferences.lastLikedProduct);
        
        // Agregar productos similares a la cola
        similares.forEach(({producto}) => {
            if (!productQueue.some(p => p.id === producto.id)) {
                productQueue.push(producto);
            }
        });
    }
    
    // Agregar productos aleatorios si la cola está casi vacía
    while (productQueue.length < 5) {
        const productosDisponibles = productos.filter(p => 
            !userPreferences.likedProducts.has(p.id) && 
            !productQueue.some(qp => qp.id === p.id)
        );
        
        if (productosDisponibles.length === 0) break;
        
        const randomIndex = Math.floor(Math.random() * productosDisponibles.length);
        productQueue.push(productosDisponibles[randomIndex]);
    }
}

function mostrarRecomendaciones() {
    const recomendaciones = obtenerRecomendaciones();
    if (recomendaciones.length === 0) return;

    // Crear sección de recomendaciones
    const recomendacionesSection = document.createElement('div');
    recomendacionesSection.className = 'recomendaciones';
    recomendacionesSection.innerHTML = `
        <h3>Recomendados para ti</h3>
        <div class="recomendaciones-grid"></div>
    `;
    
    const grid = recomendacionesSection.querySelector('.recomendaciones-grid');
    
    // Agregar productos recomendados
    recomendaciones.forEach(producto => {
        const productoElement = document.createElement('div');
        productoElement.className = 'producto-recomendado';
        productoElement.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h4>${producto.nombre}</h4>
            <p class="precio">$${producto.precio}</p>
        `;
        grid.appendChild(productoElement);
        
        // Hacer clic en la recomendación lleva al producto
        productoElement.addEventListener('click', () => {
            const productoOriginal = document.querySelector(`[data-producto-id="${producto.id}"]`);
            if (productoOriginal) {
                productoOriginal.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Mostrar recomendaciones
    document.querySelector('.productos').prepend(recomendacionesSection);
}

function manejarLike(productoId) {
    const producto = productos.find(p => p.id === productoId);
    if (!producto) return;
    
    // Registrar like
    userPreferences.likedProducts.add(productoId);
    userPreferences.lastLikedProduct = producto;
    
    // Actualizar cola de productos
    actualizarColaProductos();
    
    // Animar el botón de like
    const likeBtn = document.querySelector(`[data-producto-id="${productoId}"] .like-btn`);
    if (likeBtn) {
        likeBtn.classList.add('active');
    }
    
    // Mostrar el siguiente producto después de un breve delay
    setTimeout(() => {
        const productoActual = document.querySelector(`[data-producto-id="${productoId}"]`);
        if (productoActual) {
            const nextProduct = productoActual.nextElementSibling;
            if (nextProduct) {
                nextProduct.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, 1000);
}

// Manejar el scroll
document.querySelector('.productos').addEventListener('scroll', (e) => {
    const productos = document.querySelectorAll('.producto');
    const containerHeight = e.target.clientHeight;
    
    productos.forEach(producto => {
        const rect = producto.getBoundingClientRect();
        const visible = rect.top >= 0 && rect.bottom <= containerHeight;
        
        if (visible) {
            currentProductIndex = Array.from(productos).indexOf(producto);
        }
    });
    
    // Si estamos cerca del final, cargar más productos
    if (currentProductIndex >= productQueue.length - 3) {
        actualizarColaProductos();
    }
});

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
