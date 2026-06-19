// ===========================
// CARRITO UNIVERSAL STELLAR
// ===========================

const cartBtn = document.getElementById("cartBtn");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Guardar
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Actualizar interfaz
function updateCart() {

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;
    let cantidad = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;
        cantidad += item.quantity;

        cartItems.innerHTML += `
        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-info">
                <h4>${item.name}</h4>

                <p>$${item.price}</p>

                <small>
                    Sabor: ${item.flavor || "Sin especificar"}
                </small>

                <br>

                <small>
                    Cantidad: ${item.quantity}
                </small>
            </div>

            <button onclick="removeItem(${index})">
                ✖
            </button>

        </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = `
        <p class="cart-empty">
            Tu carrito está vacío
        </p>`;
    }

    cartCount.textContent = cantidad;
    cartTotal.textContent = `$${total.toFixed(2)} MXN`;

    saveCart();
}

// ===========================
// AGREGAR PRODUCTO
// ===========================

function addToCart(name, price, image, flavor, quantity) {

    const existing = cart.find(
        p => p.name === name && p.flavor === flavor
    );

    if (existing) {

        existing.quantity += quantity;

    } else {

        cart.push({
            name,
            price,
            image,
            flavor,
            quantity
        });

    }

    updateCart();

    cartPanel.classList.add("open");
}

window.addToCart = addToCart;

// ===========================
// ELIMINAR PRODUCTO
// ===========================

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

window.removeItem = removeItem;

// ===========================
// ABRIR CARRITO
// ===========================

cartBtn?.addEventListener("click", () => {
    cartPanel.classList.add("open");
});

// ===========================
// CERRAR CARRITO
// ===========================

closeCart?.addEventListener("click", () => {
    cartPanel.classList.remove("open");
});

// ===========================
// PEDIDO WHATSAPP
// ===========================

checkoutBtn?.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Tu carrito está vacío");
        return;
    }

    let mensaje =
`🛒 PEDIDO Tío Mayorista VPS

`;

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        mensaje +=
`• ${item.name}
Sabor: ${item.flavor || "Sin especificar"}
Cantidad: ${item.quantity}
Precio: $${item.price}

`;
    });

    mensaje +=
`
------------------------
TOTAL: $${total} MXN
`;

    const telefono = "525537413973";

    const url =
`https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
});

// Inicializar
updateCart();