const fs = require('fs');

function patch(file, pairs) {
    let s = fs.readFileSync(file, 'utf8');
    const eol = s.includes('\r\n') ? '\r\n' : '\n';
    s = s.replace(/^[\r\n]+/, '');
    for (const [oldS, newS, count = 1] of pairs) {
        const o = oldS.replace(/\n/g, eol);
        const n = newS.replace(/\n/g, eol);
        const parts = s.split(o);
        const found = parts.length - 1;
        if (found !== count) throw new Error(file + ': expected ' + count + ' match(es), got ' + found + ' for ' + oldS.slice(0, 60));
        s = parts.join(n);
    }
    fs.writeFileSync(file, s);
}

// ---------- index.html ----------
patch('index.html', [
    [
        '<a href="#">Home</a>',
        '<a href="#home">Home</a>'
    ],
    [
        '<button class="cart" id="cart-toggle">',
        '<button class="cart" id="cart-toggle" type="button">'
    ],
    [
        '<section class="hero">',
        '<section class="hero" id="home">'
    ],
    [
        '<button class="add-to-cart">ADD TO CART</button>',
        '<button class="add-to-cart" type="button">ADD TO CART</button>',
        3
    ],
    [
        'alt="Soccer cleats">',
        'alt="Adidas F50 Elite soccer cleats">'
    ],
    [
        'alt="Soccer jersey">',
        'alt="Inter Milan 26/27 Away Kit jersey">'
    ],
    [
        'alt="Soccer accessories">',
        'alt="Adidas Tiro Club soccer shin guards">'
    ],
    [
`    </div>
<!-- BRANDS SHOWCASE -->

<section class="brands" id="brands">`,
`    </div>

</section>

<!-- BRANDS SHOWCASE -->

<section class="brands" id="brands">`
    ],
    [
        '<h2> OUR TRUSTED BRANDS</h2>',
        '<h2>OUR TRUSTED BRANDS</h2>'
    ],
    [
`</footer>
</section>

    <!-- JAVASCRIPT -->
     <!-- SHOPPING CART PANEL -->`,
`</footer>

    <!-- SHOPPING CART PANEL -->`
    ],
    [
        '<button id="close-cart">✕</button>',
        '<button id="close-cart" type="button" aria-label="Close cart">✕</button>'
    ],
    [
        '<button id="amazon-button">',
        '<button id="amazon-button" type="button">'
    ],
    [
`</div>
</div>
    <script src="script.js"></script>`,
`</div>
</div>

    <!-- JAVASCRIPT -->
    <script src="script.js"></script>`
    ]
]);

// ---------- product pages ----------
for (const file of ['cones.html', 'f50.html', 'inter.html', 'jersey.html', 'liverpool.html', 'predator.html', 'product.html', 'shin-guards.html', 'training-kit.html']) {
    patch(file, [
        ['src="images/', 'src="Images/']
    ]);
}

patch('f50.html', [
    [
`    </section>
    </section>

    <!-- SIZE ALERT POPUP -->`,
`    </section>

    <!-- SIZE ALERT POPUP -->`
    ],
    [
`    <footer class="footer">
    <footer class="footer">`,
`    <footer class="footer">`
    ]
]);

patch('inter.html', [
    [
`    <footer class="footer">
        <div class="footer-bottom">
            <p>© 2026 TOUCHLINE. ALL RIGHTS RESERVED.</p>
            <p>BUILT FOR THE BEAUTIFUL GAME.</p>
        </div>

<!-- SIZE ALERT POPUP -->

<div class="size-popup" id="size-popup">

    <div class="size-popup-content">

        <h2>SIZE REQUIRED</h2>

        <p>Please select your jersey size before continuing.</p>

        <button onclick="closeSizePopup()">GOT IT</button>

    </div>

</div>

    </footer>`,
`<!-- SIZE ALERT POPUP -->

<div class="size-popup" id="size-popup">

    <div class="size-popup-content">

        <h2>SIZE REQUIRED</h2>

        <p>Please select your jersey size before continuing.</p>

        <button onclick="closeSizePopup()">GOT IT</button>

    </div>

</div>

    <footer class="footer">
        <div class="footer-bottom">
            <p>© 2026 TOUCHLINE. ALL RIGHTS RESERVED.</p>
            <p>BUILT FOR THE BEAUTIFUL GAME.</p>
        </div>
    </footer>`
    ]
]);

patch('product.html', [
    [
`    <footer class="footer">
        <div class="footer-bottom">
            <p>© 2026 TOUCHLINE. ALL RIGHTS RESERVED.</p>
            <p>BUILT FOR THE BEAUTIFUL GAME.</p>
        </div>

<!-- SIZE ALERT POPUP -->

<div class="size-popup" id="size-popup">

    <div class="size-popup-content">

        <h2>SIZE REQUIRED</h2>

        <p>Please select your shoe size before continuing.</p>

        <button onclick="closeSizePopup()">GOT IT</button>

    </div>

</div>

    </footer>`,
`<!-- SIZE ALERT POPUP -->

<div class="size-popup" id="size-popup">

    <div class="size-popup-content">

        <h2>SIZE REQUIRED</h2>

        <p>Please select your shoe size before continuing.</p>

        <button onclick="closeSizePopup()">GOT IT</button>

    </div>

</div>

    <footer class="footer">
        <div class="footer-bottom">
            <p>© 2026 TOUCHLINE. ALL RIGHTS RESERVED.</p>
            <p>BUILT FOR THE BEAUTIFUL GAME.</p>
        </div>
    </footer>`
    ]
]);

patch('shin-guards.html', [
    [
`            <p>BUILT FOR THE GAME.</p>`,
`            <p>BUILT FOR THE BEAUTIFUL GAME.</p>`
    ],
    [
`            <a href="https://www.adidas.com/us/search?q=adidas+tiro+club+shin+guards"
               target="_blank"
               class="product-buy-button">`,
`            <a href="https://www.adidas.com/us/search?q=adidas+tiro+club+shin+guards"
               target="_blank"
               rel="noopener noreferrer"
               class="product-buy-button">`
    ]
]);

patch('training-kit.html', [
    [
`            <p>BUILT FOR THE GAME.</p>`,
`            <p>BUILT FOR THE BEAUTIFUL GAME.</p>`
    ],
    [
`href="https://www.walmart.com/ip/Agility-Ladder-Speed-Training-Equipment-Set-4-Agility-Hurdles-20ft-Ladder-Cones-Parachute-5-Bands/20887814047?wmlspartner=wlpa&selectedSellerId=103125690&gclsrc=aw.ds&&adid=2222222222720887814047_103125690_205542043434_24256077593&wl0=&wl1=g&wl2=c&wl3=832970576571&wl4=pla-2507424389006&wl5=9011692&wl6=&wl7=&wl8=&wl9=pla&wl10=5793842811&wl11=online&wl12=20887814047_103125690&veh=sem"`,
`href="https://www.walmart.com/ip/Agility-Ladder-Speed-Training-Equipment-Set-4-Agility-Hurdles-20ft-Ladder-Cones-Parachute-5-Bands/20887814047"`
    ]
]);

// ---------- script.js ----------
{
    let before = fs.readFileSync('script.js', 'utf8');
    const urlLines = (before.match(/^[ \t]*url: "[^"]*",\r?\n/gm) || []).length;
    if (urlLines !== 6) throw new Error('script.js: expected 6 unused url lines, got ' + urlLines);
    patch('script.js', [
        ['onclick="removeFromCart(${index})"', 'type="button" onclick="removeFromCart(${index})"'],
        [
`                    <button class="add-to-cart"
                        onclick="addCatalogProduct('\${product.name}', this)">`,
`                    <button type="button" class="add-to-cart"
                        onclick="addCatalogProduct('\${product.name}', this)">`
        ],
        [
`document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.id;

        const filterButton = document.querySelector(
            \`.filter-btn[data-filter="\${category}"]\`
        );

        if (filterButton) {
            filterButton.click();
        }

        document.getElementById("shop").scrollIntoView({
            behavior: "smooth"
        });

    });

});`,
`document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.id;

        const filterButton = document.querySelector(
            \`.filter-btn[data-filter="\${category}"]\`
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

displayProducts();`
        ]
    ]);
    let s = fs.readFileSync('script.js', 'utf8');
    s = s.replace(/^[ \t]*url: "[^"]*",\r?\n/gm, '');
    if (/^[ \t]*url: /m.test(s)) throw new Error('script.js: url lines still present');
    fs.writeFileSync('script.js', s);
}

// ---------- style.css ----------
patch('style.css', [
    [
`body {
    background: #0a0d0b;
    color: #ffffff;
    font-family: Arial, sans-serif;
}`,
`body {
    background: #0a0d0b;
    color: #ffffff;
    font-family: 'Inter', sans-serif;
}`
    ],
    [
`/* TOUCHLINE TYPOGRAPHY */

body {
    font-family: 'Inter', sans-serif;
}

h1, h2, h3 {`,
`/* TOUCHLINE TYPOGRAPHY */

h1, h2, h3 {`
    ],
    [
`.logo {
    font-size: 27px;
    font-weight: 900;
    letter-spacing: 2px;
}`,
`.logo {
    color: #ffffff;
    text-decoration: none;
    font-family: 'Oswald', sans-serif;
    font-size: 28px;
    font-weight: 900;
    letter-spacing: 2px;
}`
    ],
    [
`.back-link {
    color: #b7f34a;
    text-decoration: none;
    font-family: 'Oswald', sans-serif;
    letter-spacing: 2px;
}

.logo {
    color: white;
    text-decoration: none;
    font-family: 'Oswald', sans-serif;
    font-size: 28px;
}

.logo span {
    color: #b7f34a;
}

/* PRODUCT SIZE SELECTOR */`,
`.back-link {
    color: #b7f34a;
    text-decoration: none;
    font-family: 'Oswald', sans-serif;
    letter-spacing: 2px;
}

/* PRODUCT SIZE SELECTOR */`
    ],
    [
`/* CATEGORIES */


/* CATEGORIES */

.categories {`,
`/* CATEGORIES */

.categories {`
    ],
    [
`    border: 1px solid #293229;
    border-radius: 8px;
    transition: 0.3s;
}

.category-card::before {`,
`    border: 1px solid #293229;
    border-radius: 8px;
    cursor: pointer;
    transition: 0.3s;
}

.category-card::before {`
    ],
    [
`.cleats-card {
    background-image: url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUOsCfS0-zMh61wERrnOGDn9K-apFUPKuEwx0nJzr6mQ&s=10");
}

.jerseys-card {
    background-image: url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnWW1lKxFkGphE0DB8fXcwb6tUGTIMK1P98CjLDLGcPQ&s=10");
}

.accessories-card {
    background-image: url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0_82wU15hyGdEtSGennbpn86EW7TtsG8uW69Fh2sTbA&s=10");
}`,
`.cleats-card {
    background-image: url("Images/featured-cleats.jpg");
}

.jerseys-card {
    background-image: url("Images/featured-jersey.jpg");
}

.accessories-card {
    background-image: url("Images/featured-accessories.jpg");
}`
    ],
    [
`.product-card {
    background: #151b16;
    border: 1px solid #293229;
    border-radius: 8px;
    overflow: hidden;
    transition: 0.3s;
}

.product-card:hover {
    transform: translateY(-6px);
    border-color: #b7f34a;
}`,
`.product-card {
    background: #151b16;
    border: 1px solid #293229;
    border-radius: 8px;
    overflow: hidden;
    transition: transform 0.3s ease, border-color 0.3s ease;
}`
    ],
    [
`/* PRODUCT CARD HOVER EFFECT */

.product-card {
    transition: transform 0.3s ease, border-color 0.3s ease;
}

.product-card:hover {
    transform: translateY(-8px);
    border-color: #b7f34a;
}`,
`/* PRODUCT CARD HOVER EFFECT */

.product-card:hover {
    transform: translateY(-8px);
    border-color: #b7f34a;
}`
    ],
    [
`/* ABOUT SECTION SPACING */

.about {
    padding-bottom: 110px;
}

.brands {
    padding-top: 70px;
}
/* BRAND SHOWCASE */`,
`/* ABOUT SECTION */

.about {
    padding: 0 8% 110px;
}

/* BRAND SHOWCASE */`
    ]
]);

fs.appendFileSync('style.css', `
/* RESPONSIVE LAYOUT */

@media (max-width: 900px) {
    .navbar {
        padding: 0 5%;
    }

    nav {
        gap: 20px;
    }

    .hero {
        padding: 90px 6%;
    }

    .hero h1 {
        font-size: 56px;
    }

    .categories,
    .products,
    .shop {
        padding-left: 6%;
        padding-right: 6%;
    }

    .category-container,
    .product-container,
    .shop-container {
        grid-template-columns: repeat(2, 1fr);
    }

    .about {
        padding-left: 6%;
        padding-right: 6%;
    }

    .brands {
        padding-left: 6%;
        padding-right: 6%;
    }

    .footer {
        padding-left: 6%;
        padding-right: 6%;
    }

    .product-page {
        padding: 70px 6%;
        gap: 40px;
    }
}

@media (max-width: 640px) {
    .navbar {
        height: auto;
        padding: 14px 5%;
        flex-wrap: wrap;
        gap: 12px;
    }

    nav {
        order: 3;
        width: 100%;
        gap: 18px;
        flex-wrap: wrap;
    }

    .cart {
        padding: 9px 14px;
        font-size: 13px;
    }

    .hero {
        min-height: 0;
        padding: 64px 5% 72px;
    }

    .subtitle {
        letter-spacing: 2px;
    }

    .hero h1 {
        font-size: 44px;
    }

    .categories,
    .products,
    .shop {
        padding: 60px 5%;
    }

    .section-heading h2 {
        font-size: 24px;
    }

    .category-container,
    .product-container,
    .shop-container {
        grid-template-columns: 1fr;
    }

    .category-card {
        min-height: 200px;
    }

    .accessories-card h3 {
        transform: none;
    }

    .about {
        padding: 0 5% 70px;
    }

    .about-label {
        font-size: 13px;
        letter-spacing: 2px;
    }

    .brands {
        padding: 50px 5% 60px;
    }

    .brand-list {
        gap: 24px 32px;
        margin-top: 30px;
    }

    .brand-list span {
        font-size: 21px;
    }

    .footer {
        padding: 50px 5% 22px;
    }

    .footer-content {
        flex-direction: column;
        gap: 30px;
        padding-bottom: 35px;
    }

    .footer-bottom {
        flex-direction: column;
        gap: 6px;
    }

    .product-page {
        grid-template-columns: 1fr;
        padding: 40px 5% 60px;
        gap: 28px;
    }

    .product-page-info h1 {
        font-size: 32px;
    }

    .product-buy-button {
        width: 100%;
        text-align: center;
    }

    .cart-panel {
        width: 100%;
        right: -100%;
        padding: 24px;
    }

    .cart-total {
        left: 24px;
        right: 24px;
        bottom: 24px;
    }
}
`);

// ---------- favicon link on every page ----------
for (const file of ['index.html', 'cones.html', 'f50.html', 'inter.html', 'jersey.html', 'liverpool.html', 'predator.html', 'product.html', 'shin-guards.html', 'training-kit.html']) {
    let s = fs.readFileSync(file, 'utf8');
    const eol = s.includes('\r\n') ? '\r\n' : '\n';
    if (!/<\/title>\r?\n/.test(s)) throw new Error(file + ': no title line');
    if (s.includes('favicon.svg')) throw new Error(file + ': favicon already added');
    s = s.replace(/(<\/title>\r?\n)/, '$1    <link rel="icon" type="image/svg+xml" href="favicon.svg">' + eol);
    fs.writeFileSync(file, s);
}

console.log('TOUCHLINE files cleaned');
