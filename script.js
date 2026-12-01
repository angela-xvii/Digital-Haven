
// ==========================================
// DIGITAL HAVEN - 100 PRODUCTS WEBSITE
// ==========================================

// PRODUCT CATEGORIES
const productTypes = [
    { name: "Smartphone", price: 12999, image: "photo-1511707171634-5f897ff02aa9" },
    { name: "Laptop", price: 35999, image: "photo-1496181133206-80ce9b88a853" },
    { name: "Wireless Headphones", price: 2499, image: "photo-1505740420928-5e560c06d30e" },
    { name: "Smart Watch", price: 3999, image: "photo-1523275335684-37898b6baf30" },
    { name: "Digital Camera", price: 18999, image: "photo-1516035069371-29a1b244cc32" },
    { name: "Bluetooth Speaker", price: 1799, image: "photo-1608043152269-423dbba4e7e1" },
    { name: "Tablet", price: 15999, image: "photo-1544244015-0df4b3ffc6b0" },
    { name: "Gaming Controller", price: 2999, image: "photo-1592840496694-26d035b52b48" },
    { name: "Computer Mouse", price: 899, image: "photo-1527864550417-7fd91fc51a46" },
    { name: "Computer Keyboard", price: 1499, image: "photo-1587829741301-dc798b83add3" },
    { name: "Monitor", price: 8999, image: "photo-1527443224154-c4a3942d3acf" },
    { name: "Printer", price: 5999, image: "photo-1612815154858-60aa4c59eaa6" },
    { name: "Power Bank", price: 1299, image: "photo-1609091839311-d5365f9ff1c5" },
    { name: "USB Flash Drive", price: 499, image: "photo-1618410320928-25228d811631" },
    { name: "Microphone", price: 2499, image: "photo-1590602847861-f357a9332bbc" },
    { name: "Gaming Headset", price: 3299, image: "photo-1599669454699-248893623440" },
    { name: "Router", price: 1899, image: "photo-1544197150-b99a580bb7a8" },
    { name: "External Hard Drive", price: 3499, image: "photo-1597872200969-2b65d56bd16b" },
    { name: "Webcam", price: 1599, image: "photo-1587826080692-f439cd0b70da" },
    { name: "Projector", price: 8999, image: "photo-1535016120720-40c646be5580" }
];

// ==========================================
// GENERATE EXACTLY 100 PRODUCTS
// ==========================================

const products = Array.from({ length: 100 }, (_, index) => {
    const type = productTypes[index % productTypes.length];
    const modelNumber = Math.floor(index / productTypes.length) + 1;

    return {
        id: index + 1,
        name: modelNumber === 1
            ? type.name
            : `${type.name} Model ${modelNumber}`,
        price: type.price + ((modelNumber - 1) * 250),
        image: `https://images.unsplash.com/${type.image}?auto=format&fit=crop&w=600&q=80`
    };
});

// ==========================================
// CART
// ==========================================

let cart = [];

const productList = document.getElementById("productList");
const cartCount = document.getElementById("cartCount");

// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts(items) {
    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = `
            <div class="col-12 text-center">
                <h5>No products found.</h5>
            </div>
        `;
        return;
    }

    items.forEach(product => {
        productList.innerHTML += `
            <div class="col-lg-3 col-md-4 col-sm-6">
                <div class="product-card">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.src='https://placehold.co/600x400?text=Digital+Haven'"
                    >

                    <div class="product-details">
                        <h5>${product.id}. ${product.name}</h5>

                        <p class="product-price">
                            ₱${product.price.toLocaleString("en-PH")}
                        </p>

                        <button
                            class="btn btn-primary w-100"
                            onclick="addToCart(${product.id})">
                            Add to Cart
                        </button>
                    </div>

                </div>
            </div>
        `;
    });
}

// ==========================================
// SEARCH PRODUCTS
// ==========================================

document.getElementById("searchInput").addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);
});

// ==========================================
// ADD TO CART
// ==========================================

function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added to your cart!");
}

// ==========================================
// UPDATE CART COUNT
// ==========================================

function updateCart() {
    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;
}

// ==========================================
// SHOW CART
// ==========================================

function showCart() {
    const modalElement = document.getElementById("cartModal");

    const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
        cartTotal.textContent = "Total: ₱0.00";
    } else {
        let total = 0;

        cartItems.innerHTML = cart.map(item => {
            const subtotal = item.price * item.quantity;

            total += subtotal;

            return `
                <div class="d-flex justify-content-between align-items-center mb-3">

                    <div>
                        <strong>${item.name}</strong><br>
                        ₱${item.price.toLocaleString("en-PH")}
                        × ${item.quantity}
                    </div>

                    <button
                        class="btn btn-sm btn-danger"
                        onclick="removeFromCart(${item.id})">
                        Remove
                    </button>

                </div>
            `;
        }).join("");

        cartTotal.textContent =
            "Total: ₱" + total.toLocaleString("en-PH");
    }

    modal.show();
}

// ==========================================
// REMOVE PRODUCT FROM CART
// ==========================================

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    updateCart();
    showCart();
}

// ==========================================
// CHECKOUT
// ==========================================

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping at Digital Haven!");

    cart = [];

    updateCart();

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("cartModal")
    ).hide();
}

// ==========================================
// CONTACT FORM
// ==========================================

document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value;

    alert("Thank you, " + name + "! Your message has been received.");

    this.reset();
});

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

displayProducts(products);
updateCart();

console.log("Digital Haven loaded: " + products.length + " products.");
