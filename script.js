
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

cartButton.addEventListener("click", () => {
    cartPanel.classList.add("active");
});

closeCart.addEventListener("click", () => {
    cartPanel.classList.remove("active");
});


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
                <button onclick="removeFromCart(${index})">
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
    ".product-card .add-to-cart"
);

featuredButtons.forEach(button => {

    button.addEventListener("click", () => {

        const productCard = button.closest(".product-card");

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
        url: "https://www.nike.com/w/nike-mercurial-vapor-soccer-shoes-1gdj0z1r20mzy7ok",
        page: "product.html"
    },

    {
        name: "Adidas Predator Elite",
        category: "cleats",
        price: 149.99,
        image: "Images/predator-elite.jpg",
        url: "https://www.adidas.com/us/search?q=perdator+elite",
        page: "predator.html"
    },

    {
        name: "Liverpool FC 26-27 Home Kit",
        category: "jerseys",
        price: 99.99,
        image: "Images/liverpool-kit.jpg",
        url: "https://www.adidas.com/us/search?q=liverpool+home+kit",
        page: "liverpool.html"
    },

    {
        name: "Performance Training Jersey",
        category: "jerseys",
        price: 49.99,
        image: "Images/training-jersey.jpg",
        url: "https://www.adidas.com/us/tiro-26-competition-training-jersey/KA7592.html",
        page: "jersey.html"
    },

    {
        name: "Training Essentials Kit",
        category: "accessories",
        price: 34.99,
        image: "Images/training-kit.jpg",
        url: "https://www.walmart.com/ip/Agility-Ladder-Speed-Training-Equipment-Set-4-Agility-Hurdles-20ft-Ladder-Cones-Parachute-5-Bands/20887814047?wmlspartner=wlpa&selectedSellerId=103125690&gclsrc=aw.ds&&adid=2222222222720887814047_103125690_205542043434_24256077593&wl0=&wl1=g&wl2=c&wl3=832970576571&wl4=pla-2507424389006&wl5=9011692&wl6=&wl7=&wl8=&wl9=pla&wl10=5793842811&wl11=online&wl12=20887814047_103125690&veh=sem&gad_source=4&gad_campaignid=24256077593&gclid=Cj0KCQiAic_YBhDZARIsAK9OqTu9JTxXTnj_dYPv7WHJ4faw2kYavU5TWLh4CvqMbAtj0k2QPdqz2YAaAhQ8EALw_wcB",
        page: "training-kit.html"
    },

    {
        name: "Soccer Training Cones",
        category: "accessories",
        price: 14.99,
        image: "Images/training-cones.jpg",
        url: "https://www.amazon.com/gp/aw/d/B01LWP5LP9?pd_rd_plhdr=t&hsa_cr_id=0&qid=1796525708&sr=1-1-fec03104-6f11-4242-8f79-15fae2896f66&i=aps&aref=1BnRum5p4Z&_encoding=UTF8&ref_=sbx_s_sparkle_sbtcd_asin_0_title&pd_rd_w=ZstDZ&content-id=amzn1.sym.22e060df-ce87-467b-805a-61b8bd37fbe9%3Aamzn1.sym.22e060df-ce87-467b-805a-61b8bd37fbe9&pf_rd_p=22e060df-ce87-467b-805a-61b8bd37fbe9&pf_rd_r=4S9Y3DERRZSCRNRPKXDX&pd_rd_wg=JBz7M&pd_rd_r=3f79b5ea-1bf0-4b7b-bbc0-c4d69b41bd84&th=1",
        page: "cones.html"
    }

];


// =====================================
// DISPLAY SHOP PRODUCTS
// =====================================

const shopContainer = document.getElementById("shop-container");

function displayProducts(category = "all") {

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

                    <button class="add-to-cart"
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

amazonButton.addEventListener("click", () => {

    if (cart.length === 0) return;

    const productNames = cart.map(item => item.name);

    const searchQuery = productNames.join(" ");

    const amazonURL = "https://www.amazon.com/s?k=" +
        encodeURIComponent(searchQuery);

    window.open(amazonURL, "_blank");

});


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
