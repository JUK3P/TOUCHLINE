// =====================================
// TOUCHLINE SHOPPING CART
// =====================================

let cart = [];

const cartButton = document.getElementById("cart-toggle");
const cartPanel = document.getElementById("cart-panel");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const amazonButton = document.getElementById("amazon-button");


// =====================================
// OPEN AND CLOSE CART
// =====================================

if (cartButton && cartPanel && closeCart) {

    cartButton.addEventListener("click", () => {
        cartPanel.classList.add("active");
    });

    closeCart.addEventListener("click", () => {
        cartPanel.classList.remove("active");
    });

}


// =====================================
// UPDATE SHOPPING CART
// =====================================

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)}</p>
                <button type="button" onclick="removeFromCart(${index})">
                    REMOVE
                </button>
            </div>
        `;

    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cartTotal.textContent = total.toFixed(2);
    cartButton.textContent = `Cart (${cart.length})`;

    amazonButton.style.display = cart.length > 0 ? "block" : "none";
}


// =====================================
// REMOVE PRODUCTS FROM CART
// =====================================

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}


// =====================================
// FEATURED PRODUCTS ADD TO CART
// =====================================

const featuredButtons = document.querySelectorAll(
    ".product-card .add-to-cart[onclick]"
);

document.querySelectorAll(".product-container .product-card").forEach(productCard => {

    const button = productCard.querySelector(".add-to-cart");

    if (!button) return;

    button.addEventListener("click", () => {

        const name = productCard.querySelector("h3").textContent;

        const price = parseFloat(
            productCard.querySelector(".price").textContent.replace("$", "")
        );

        cart.push({
            name: name,
            price: price
        });

        updateCart();

        button.textContent = "ADDED! ✓";

        setTimeout(() => {
            button.textContent = "ADD TO CART";
        }, 1000);

    });

});


// =====================================
// TOUCHLINE PRODUCT CATALOG
// =====================================

const products = [

    {
        name: "Nike Mercurial Vapor",
        category: "cleats",
        price: 119.99,
        image: "Images/mercurial-vapor.jpg",
        page: "product.html"
    },

    {
        name: "Adidas Predator Elite",
        category: "cleats",
        price: 149.99,
        image: "Images/predator-elite.jpg",
        page: "predator.html"
    },

    {
        name: "Puma Future 7 Match FG/AG",
        category: "cleats",
        price: 89.99,
        image: "Images/puma-future.jpg",
        page: "puma-future.html"
    },

    {
        name: "Nike Tiempo Legend 10 Academy",
        category: "cleats",
        price: 84.99,
        image: "Images/tiempo.jpg",
        page: "tiempo.html"
    },

    {
        name: "Liverpool FC 26-27 Home Kit",
        category: "jerseys",
        price: 99.99,
        image: "Images/liverpool-kit.jpg",
        page: "liverpool.html"
    },

    {
        name: "Performance Training Jersey",
        category: "jerseys",
        price: 49.99,
        image: "Images/training-jersey.jpg",
        page: "jersey.html"
    },

    {
        name: "Adidas Tiro 26 Training Jacket",
        category: "jerseys",
        price: 74.99,
        image: "Images/tiro-jacket.jpg",
        page: "tiro-jacket.html"
    },

    {
        name: "Puma teamFINAL 26 Training Jersey",
        category: "jerseys",
        price: 59.99,
        image: "Images/puma-jersey.jpg",
        page: "puma-jersey.html"
    },

    {
        name: "Training Essentials Kit",
        category: "accessories",
        price: 34.99,
        image: "Images/training-kit.jpg",
        page: "training-kit.html"
    },

    {
        name: "Soccer Training Cones",
        category: "accessories",
        price: 14.99,
        image: "Images/training-cones.jpg",
        page: "cones.html"
    },

    {
        name: "Nike Flight Soccer Ball",
        category: "accessories",
        price: 162.00,
        image: "Images/flight-ball.jpg",
        page: "flight-ball.html"
    },

    {
        name: "Adidas Predator Pro Goalkeeper Gloves",
        category: "accessories",
        price: 129.99,
        image: "Images/goalkeeper-gloves.jpg",
        page: "goalkeeper-gloves.html"
    }

];


// =====================================
// DISPLAY SHOP PRODUCTS
// =====================================

const shopContainer = document.getElementById("shop-container");

function displayProducts(category = "all") {

    if (!shopContainer) return;

    shopContainer.innerHTML = "";

    const filteredProducts = category === "all"
        ? products
        : products.filter(product => product.category === category);

    filteredProducts.forEach(product => {

        shopContainer.innerHTML += `

            <div class="product-card">

                <div class="product-image">

                    <a href="${product.page}">
                        <img src="${product.image}" alt="${product.name}">
                    </a>

                </div>

                <div class="product-info">

                    <p class="product-category">
                        ${product.category.toUpperCase()}
                    </p>

                    <h3>
                        <a href="${product.page}">
                            ${product.name}
                        </a>
                    </h3>

                    <p class="price">
                        $${product.price.toFixed(2)}
                    </p>

                    <button type="button" class="add-to-cart"
                        onclick="addCatalogProduct('${product.name}', this)">
                        ADD TO CART
                    </button>

                </div>

            </div>

        `;

    });

}


// =====================================
// ADD CATALOG PRODUCTS TO CART
// =====================================

function addCatalogProduct(productName, button) {

    const product = products.find(item => item.name === productName);

    if (!product) return;

    cart.push({
        name: product.name,
        price: product.price
    });

    updateCart();

    button.textContent = "ADDED! ✓";

    setTimeout(() => {
        button.textContent = "ADD TO CART";
    }, 1000);

}


// =====================================
// PRODUCT CATEGORY FILTERS
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        displayProducts(category);

    });

});


// =====================================
// AMAZON PURCHASE BUTTON
// =====================================

if (amazonButton) {

    amazonButton.addEventListener("click", () => {

        if (cart.length === 0) return;

        const productNames = cart.map(item => item.name);

        const searchQuery = productNames.join(" ");

        const amazonURL = "https://www.amazon.com/s?k=" +
            encodeURIComponent(searchQuery);

        window.open(amazonURL, "_blank");

    });

}


// =====================================
// CATEGORY CARD NAVIGATION
// =====================================

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.id;

        const filterButton = document.querySelector(
            `.filter-btn[data-filter="${category}"]`
        );

        if (filterButton) {
            filterButton.click();
        }

        document.getElementById("shop").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// =====================================
// SHOW ALL PRODUCTS ON PAGE LOAD
// =====================================

displayProducts();


// =====================================
// SCROLL REVEAL
// =====================================

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {

    const revealTargets = document.querySelectorAll("section:not(.hero), .footer");

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }

        });

    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

    revealTargets.forEach(target => {
        if (target.classList.contains("categories")) return;
        target.classList.add("reveal");
        revealObserver.observe(target);
    });

}
