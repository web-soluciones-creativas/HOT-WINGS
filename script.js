document.addEventListener('DOMContentLoaded', () => {
    let cart = [];
    const cartCount = document.getElementById('cartCount');
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const productModal = document.getElementById('productModal');

    // Datos de productos y variantes
    const products = {
        alitas: {
            title: "Alitas",
            desc: "Alitas crujientes con salsa de la casa",
            img: "https://peopleenespanol.com/thmb/eIzHIpyKjpSqduLe9100o0Oty3Y=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/b8b86683-aa45-4419-9e1f-c785e7bdc35d-27285d3a0c7a4169aa927cc305ddf131.jpg",
            variants: [
                { name: "6 piezas - Buffalo", price: 90 },
                { name: "12 piezas - BBQ", price: 160 },
                { name: "18 piezas - Mango Habanero", price: 230 }
            ]
        },
        hamburguesa: {
            title: "Hamburguesa",
            desc: "Carne 100% Angus, queso cheddar, lechuga, tomate y cebolla",
            img: "https://www.shutterstock.com/image-photo/delicious-gourmet-burger-sesame-seed-600nw-2591696177.jpg",
            variants: [
                { name: "Sencilla", price: 110 },
                { name: "Doble carne", price: 150 },
                { name: "Con bacon y queso extra", price: 180 }
            ]
        },
        hotdog: {
            title: "Hot Dog",
            desc: "Salchicha premium en pan suave",
            img: "https://thumbs.dreamstime.com/b/perro-caliente-americano-cl%C3%A1sico-con-mostaza-de-ketchup-y-lechuga-descansando-en-servilleta-cuadros-delicioso-hot-dog-sobre-393490239.jpg",
            variants: [
                { name: "Clásico", price: 65 },
                { name: "Con queso y bacon", price: 85 },
                { name: "Completo (todo)", price: 95 }
            ]
        },
        papas: {
            title: "Papas a la francesa",
            desc: "Corte perfecto, fritas al momento",
            img: "https://www.elespectador.com/resizer/v2/RABUY2HYMJCYHMQAWI3MR6G2XY.jpg?auth=94a2246add0c3d012ba4192d82c29e02c0ae57c6e2b71b1cd464474616364b38&width=920&height=613&smart=true&quality=60",
            variants: [
                { name: "Chica", price: 45 },
                { name: "Mediana", price: 60 },
                { name: "Grande", price: 80 }
            ]
        }
    };

    let selectedVariant = null;
    let quantity = 1;
    let currentProduct = null; // ← Variable que guarda el producto seleccionado

    // Abrir modal al hacer clic en una tarjeta
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => {
            const productKey = card.dataset.product;
            currentProduct = products[productKey];

            document.getElementById('modalImg').src = currentProduct.img;
            document.getElementById('modalTitle').textContent = currentProduct.title;
            document.getElementById('modalDesc').textContent = currentProduct.desc;

            // Cargar variantes
            const container = document.getElementById('variantsContainer');
            container.innerHTML = '';
            currentProduct.variants.forEach((v, i) => {
                const div = document.createElement('div');
                div.className = 'variant-option';
                div.innerHTML = `${v.name} <span>$${v.price}</span>`;
                div.addEventListener('click', () => {
                    document.querySelectorAll('.variant-option').forEach(el => el.classList.remove('selected'));
                    div.classList.add('selected');
                    selectedVariant = v;
                });
                if (i === 0) {
                    div.classList.add('selected');
                    selectedVariant = v;
                }
                container.appendChild(div);
            });

            quantity = 1;
            document.getElementById('qtyDisplay').textContent = quantity;

            productModal.style.display = 'flex';
        });
    });

    // Controles de cantidad
    document.getElementById('increaseQty').addEventListener('click', () => {
        quantity++;
        document.getElementById('qtyDisplay').textContent = quantity;
    });

    document.getElementById('decreaseQty').addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            document.getElementById('qtyDisplay').textContent = quantity;
        }
    });

    // Añadir al carrito
    document.getElementById('addToCartBtn').addEventListener('click', () => {
        if (!selectedVariant || !currentProduct) {
            alert('Elige una variante');
            return;
        }

        const itemName = `${currentProduct.title} - ${selectedVariant.name}`;

        const existing = cart.find(item => item.name === itemName);
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({
                name: itemName,
                price: selectedVariant.price,
                quantity: quantity
            });
        }

        updateCart();
        productModal.style.display = 'none';
    });

    // Cerrar modales
    document.getElementById('closeProductModal').addEventListener('click', () => {
        productModal.style.display = 'none';
    });

    document.getElementById('closeCartModal').addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    // Abrir carrito
    cartBtn.addEventListener('click', () => {
        renderCart();
        cartModal.style.display = 'flex';
    });

    // Actualizar contador del carrito
    function updateCart() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    // Renderizar items del carrito
    function renderCart() {
        const cartItems = document.getElementById('cartItems');
        cartItems.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align:center; color:#aaa;">Tu carrito está vacío</p>';
        }

        cart.forEach(item => {
            const div = document.createElement('div');
            div.className = 'item';
            div.innerHTML = `
                <span>${item.quantity}x ${item.name}</span>
                <span>$${(item.price * item.quantity)}</span>
            `;
            cartItems.appendChild(div);
            total += item.price * item.quantity;
        });

        document.getElementById('cartTotal').textContent = total;
    }

    // Confirmar pedido
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length === 0) return;
        alert('¡Pedido confirmado! Total: $' + document.getElementById('cartTotal').textContent + '\nGracias por tu compra 🍔');
        cart = [];
        updateCart();
        renderCart();
        cartModal.style.display = 'none';
    });

    // Cerrar modal al hacer clic fuera
    productModal.addEventListener('click', e => {
        if (e.target === productModal) productModal.style.display = 'none';
    });

    cartModal.addEventListener('click', e => {
        if (e.target === cartModal) cartModal.style.display = 'none';
    });
});