// =============================
// 🛒 1. VARIABLES GLOBALES Y ALMACENAMIENTO
// =============================

// Inicializa el carrito leyendo el localStorage o usando un array vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Guardar carrito en localStorage
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
}

// Actualizar número de ítems en el icono del carrito
function actualizarContador() {
    const contador = document.getElementById("contadorCarrito");
    if (contador) {
        const total = carrito.reduce((acc, prod) => acc + prod.cantidad, 0);
        contador.textContent = total;
    }
}

// -------------------------------
// FUNCIONES DEL CARRITO (ESTILO MODERNO)
// -------------------------------

function renderizarCarrito() {
    const cuerpoTabla = document.querySelector("#tabla-carrito tbody");
    const totalCarrito = document.getElementById("total-carrito");

    if (!cuerpoTabla) return;

    cuerpoTabla.innerHTML = "";
    let total = 0;

    carrito.forEach((prod, index) => {
        const subtotal = prod.precio * prod.cantidad;
        total += subtotal;

        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>
                <img src="images/${prod.imagen}" alt="${prod.nombre}" />
                ${prod.nombre}
            </td>
            <td>$${prod.precio.toFixed(2)}</td>
            <td>
                <div class="controlesCantidad" data-index="${index}">
                    <button class="btnCantidad" data-accion="menos">-</button>
                    <input type="number" value="${prod.cantidad}" min="1" class="inputCantidad" readonly>
                    <button class="btnCantidad" data-accion="mas">+</button>
                </div>
            </td>
            <td>$${subtotal.toFixed(2)}</td>
            <td><button class="btnEliminar" data-index="${index}">❌</button></td>
        `;
        cuerpoTabla.appendChild(fila);
    });

    if (totalCarrito) {
        totalCarrito.textContent = `$${total.toFixed(2)}`;
    }

    // Volver a adjuntar los eventos cada vez que se renderiza el carrito
    adjuntarEventosCarrito();
}

/**
 * Función central para manejar todos los eventos de la tabla del carrito.
 */
function adjuntarEventosCarrito() {
    // 1. Eventos de eliminar
    document.querySelectorAll(".btnEliminar").forEach(btn => {
        btn.addEventListener("click", e => {
            const index = e.target.getAttribute("data-index");
            carrito.splice(index, 1);
            guardarCarrito();
            renderizarCarrito();
        });
    });

    // 2. Eventos de cambio de cantidad (+ / -)
    document.querySelectorAll(".btnCantidad").forEach(btn => {
        btn.addEventListener("click", e => {
            const contenedor = e.target.closest('.controlesCantidad');
            const index = parseInt(contenedor.getAttribute("data-index"));
            const accion = e.target.getAttribute("data-accion");

            if (accion === 'mas') {
                carrito[index].cantidad++;
            } else if (accion === 'menos') {
                if (carrito[index].cantidad > 1) {
                    carrito[index].cantidad--;
                }
            }
            guardarCarrito();
            renderizarCarrito();
        });
    });

}

// -------------------------------
// ANIMACIÓN DEL ICONO DE CARRITO
// -------------------------------
function animarCarrito() {
    const icono = document.querySelector(".iconoCarrito");
    if (icono) {
        // Añadimos 'salto' para que el CSS haga la animación
        icono.classList.add("animar", "salto");
        setTimeout(() => {
            icono.classList.remove("animar", "salto");
        }, 500);
    }
}

// =============================
// 🧠 LÓGICA PRINCIPAL (DOM LOADED)
// =============================
document.addEventListener("DOMContentLoaded", () => {
    actualizarContador();

    // Lógica para la página COMPRAR.HTML (Agregar productos)
    const botonesAgregar = document.querySelectorAll(".btnAgregar");
    if (botonesAgregar.length > 0) {
        botonesAgregar.forEach(boton => {
            boton.addEventListener("click", () => {
                const nombre = boton.getAttribute("data-nombre");
                const precio = parseFloat(boton.getAttribute("data-precio"));
                // ✅ CORRECCIÓN 3: Capturar la imagen que debe venir del HTML
                const imagen = boton.getAttribute("data-imagen") || '';

                const existente = carrito.find(p => p.nombre === nombre);
                if (existente) {
                    existente.cantidad++;
                } else {
                    // ✅ CORRECCIÓN 4: Guardar la imagen en el objeto del carrito
                    carrito.push({ nombre, precio, cantidad: 1, imagen });
                }

                guardarCarrito();
                animarCarrito();
            });
        });
    }

    // Lógica para la página CARRITO.HTML (Renderizar tabla y eventos)
    const tabla = document.getElementById("tabla-carrito");
    if (tabla) {
        renderizarCarrito();

        // Evento para confirmar compra
        const btnConfirmar = document.getElementById("btn-confirmar");
        if (btnConfirmar) {
            btnConfirmar.addEventListener("click", () => {
                if (carrito.length === 0) {
                    alert("Tu carrito está vacío 🛒");
                    return;
                }
                alert("¡Gracias por tu compra! 🌙");
                carrito = [];
                guardarCarrito();
                renderizarCarrito();
            });
        }
    }
});



const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observar elementos de la sección Nosotros
document.querySelectorAll('.card, .valor-item, .about-text').forEach(el => {
    observer.observe(el);
});


// =============================
// 📧 FORMULARIO DE CONTACTO
// =============================
document.addEventListener('DOMContentLoaded', function () {
    // Manejar envío del formulario de contacto
    const formContacto = document.getElementById('form-contacto');
    if (formContacto) {
        formContacto.addEventListener('submit', function (e) {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();

            // Validar que los campos no estén vacíos
            if (!nombre || !email || !mensaje) {
                alert('Por favor, completa todos los campos');
                return;
            }

            // Validar email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Por favor, ingresa un correo electrónico válido');
                return;
            }

            // Mostrar mensaje de éxito
            alert('¡Gracias por tu mensaje! 🌙\nNos pondremos en contacto pronto.');

            // Limpiar formulario
            formContacto.reset();
        });
    }
});

document.addEventListener('DOMContentLoaded', function () {
    // Función para reiniciar todas las animaciones
    function restartAnimations() {
        // Reiniciar título clásico
        const classicWords = document.querySelectorAll('.classic-word');
        classicWords.forEach(word => {
            word.style.animation = 'none';
            void word.offsetWidth; // Trigger reflow
            word.style.animation = null;
        });

        // Reiniciar línea del título clásico
        const classicLine = document.querySelector('.classic-title::after');
        if (classicLine) {
            classicLine.style.animation = 'none';
            void classicLine.offsetWidth;
            classicLine.style.animation = 'expandLine 1s forwards';
            classicLine.style.animationDelay = '0.8s';
        }

        // Reiniciar título premium
        const premiumLetters = document.querySelectorAll('.premium-letter');
        premiumLetters.forEach(letter => {
            letter.style.animation = 'none';
            void letter.offsetWidth;
            letter.style.animation = null;
        });

        // Reiniciar decoraciones del título premium
        const premiumDecorations = document.querySelectorAll('.premium-title::before, .premium-title::after');
        premiumDecorations.forEach(decoration => {
            decoration.style.animation = 'none';
            void decoration.offsetWidth;
            decoration.style.animation = 'fadeIn 0.8s forwards';
            decoration.style.animationDelay = '1.8s';
        });

        // Reiniciar título productos
        const productsWords = document.querySelectorAll('.products-word');
        productsWords.forEach(word => {
            word.style.animation = 'none';
            void word.offsetWidth;
            word.style.animation = null;
        });

        // Reiniciar iconos flotantes
        const floatingIcons = document.querySelectorAll('.floating-icon');
        floatingIcons.forEach(icon => {
            icon.style.animation = 'none';
            void icon.offsetWidth;
            icon.style.animation = 'float 4s ease-in-out infinite, fadeIn 0.8s forwards';
        });
    }

    // Event listener para el botón de repetir
    const replayBtn = document.getElementById('replay-btn');
    replayBtn.addEventListener('click', restartAnimations);

    // Inicializar animaciones de los iconos flotantes
    const floatingIcons = document.querySelectorAll('.floating-icon');
    floatingIcons.forEach((icon, index) => {
        icon.style.animationDelay = `${0.5 + index * 0.5}s`;
    });
});