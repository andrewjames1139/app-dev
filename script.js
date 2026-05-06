// --- DATA FROM PDF ---
const products = [
    { id: 1, name: "Iced Americano", price: 198, cat: "Cold", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c", desc: "Crafted by pouring bold, concentrated espresso over ice." },
    { id: 2, name: "Iced Latte", price: 248, cat: "Cold", img: "https://images.unsplash.com/photo-1461023233037-33a7f805f939", desc: "Balanced blend where milk softens the coffee's boldness." },
    { id: 3, name: "Iced Mocha", price: 278, cat: "Cold", img: "https://images.unsplash.com/photo-1572286258217-40142c1c6a70", desc: "Espresso combined with chocolate component and fresh milk." },
    { id: 4, name: "Nitro Cold Brew", price: 200, cat: "Cold", img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a", desc: "Infusing slow-steeped cold brew coffee with nitrogen gas." },
    { id: 5, name: "Smoothie", price: 325, cat: "Non-Coffee", img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888", desc: "Berry-forward blend crafted to be thick, creamy, and refreshing." },
    { id: 6, name: "Wintermelon Lemonade", price: 218, cat: "Non-Coffee", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd", desc: "Subtle sweet wintermelon with a zesty kick of lemon." },
    { id: 7, name: "Espresso Black", price: 150, cat: "Hot", img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04", desc: "Concentrated brewed coffee served hot." },
    { id: 8, name: "Burnt Caramel Macchiato", price: 198, cat: "Hot", img: "https://images.unsplash.com/photo-1485808191679-5f633327fe41", desc: "Sweet caramel perfectly balanced with bold espresso." }
];

let cart = [];
let selectedProduct = null;
let selectedSizeMult = 1.0;

// --- NAVIGATION ---
function navigate(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    if(id === 'menu-screen') renderProducts('All');
}

// --- RENDER MENU ---
function renderProducts(category) {
    const grid = document.getElementById('main-grid');
    grid.innerHTML = "";
    const filtered = category === 'All' ? products : products.filter(p => p.cat === category);
    
    filtered.forEach(p => {
        grid.innerHTML += `
            <div class="product-card" onclick="openDetail(${p.id})">
                <img src="${p.img}">
                <h4>${p.name}</h4>
                <span class="price">₱${p.price}</span>
            </div>
        `;
    });
}

// --- CATEGORY FILTER ---
document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderProducts(e.target.dataset.category);
    });
});

// --- PRODUCT DETAIL & SIZE ---
function openDetail(id) {
    selectedProduct = products.find(p => p.id === id);
    selectedSizeMult = 1.0;
    document.getElementById('detail-img').src = selectedProduct.img;
    document.getElementById('detail-name').innerText = selectedProduct.name;
    document.getElementById('detail-desc').innerText = selectedProduct.desc;
    updateDetailPrice();
    navigate('detail-screen');
}

document.querySelectorAll('.size-icon').forEach(icon => {
    icon.addEventListener('click', (e) => {
        document.querySelectorAll('.size-icon').forEach(i => i.classList.remove('active'));
        e.target.classList.add('active');
        selectedSizeMult = parseFloat(e.target.dataset.mult);
        updateDetailPrice();
    });
});

function updateDetailPrice() {
    const finalPrice = Math.round(selectedProduct.price * selectedSizeMult);
    document.getElementById('detail-price').innerText = `₱${finalPrice}`;
}

// --- CART LOGIC ---
document.getElementById('addToCartBtn').addEventListener('click', () => {
    const finalPrice = Math.round(selectedProduct.price * selectedSizeMult);
    cart.push({ ...selectedProduct, price: finalPrice });
    document.getElementById('cart-count').innerText = cart.length;
    alert(`${selectedProduct.name} added to cart!`);
    navigate('menu-screen');
});

// --- ALL APP LOGIC ---

// 1. NAVIGATION
function navigate(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    // Scroll to top when changing screens
    window.scrollTo(0, 0);
}

// 2. SEARCH LOGIC
document.getElementById('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.cat.toLowerCase().includes(term)
    );
    
    const grid = document.getElementById('main-grid');
    grid.innerHTML = "";
    filtered.forEach(p => {
        grid.innerHTML += `
            <div class="product-card" onclick="openDetail(${p.id})">
                <img src="${p.img}">
                <h4>${p.name}</h4>
                <span class="price">₱${p.price}</span>
            </div>
        `;
    });
});

// 3. CART & ORDER FORM LOGIC
document.getElementById('viewCart').addEventListener('click', () => {
    const cartItemsDiv = document.getElementById('cart-items');
    cartItemsDiv.innerHTML = "";
    let subTotal = 0;
    const deliveryFee = 50;
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p style='text-align:center; padding:20px; color:#3b2416;'>Your cart is empty</p>";
    }

    cart.forEach((item) => {
        subTotal += item.price;
        cartItemsDiv.innerHTML += `
            <div class="cart-item" style="color:#3b2416; display:flex; justify-content:space-between; padding:10px; border-bottom:1px solid #eee;">
                <span>${item.name}</span>
                <span>₱${item.price}</span>
            </div>
        `;
    });
    
    const finalTotal = subTotal > 0 ? (subTotal + deliveryFee) : 0;
    
    document.getElementById('sub-total').innerText = `₱${subTotal}`;
    document.getElementById('final-total').innerText = `₱${finalTotal}`;
    navigate('cart-screen');
});

// 4. AUTH FORM FIXES (Prevents the "Loop")
document.getElementById('loginForm').onsubmit = (e) => {
    e.preventDefault(); // This stops the page from refreshing
    navigate('menu-screen');
};

document.getElementById('signupForm').onsubmit = (e) => {
    e.preventDefault(); // This stops the page from refreshing
    alert("Account created!");
    navigate('menu-screen');
};

document.getElementById('toSignUp').onclick = () => navigate('signup-screen');
document.getElementById('toLogin').onclick = () => navigate('login-screen');

// 5. INITIALIZE
renderProducts('All');
    
    document.getElementById('sub-total').innerText = `₱${total}`;
    document.getElementById('final-total').innerText = `₱${total}`;
    navigate('cart-screen');

document.getElementById('completeOrderBtn').addEventListener('click', () => {
    cart = [];
    document.getElementById('cart-count').innerText = "0";
    navigate('success-screen');
});

// Initialization
// --- INITIALIZATION & FIXES ---

// 1. Handle Sign-Up Form (This is what was missing)
document.getElementById('signupForm').onsubmit = (e) => {
    e.preventDefault();
    alert("Account created successfully!");
    navigate('menu-screen'); // Takes user to Menu after registering
};

// 2. Handle Login Form
document.getElementById('loginForm').onsubmit = (e) => {
    e.preventDefault();
    navigate('menu-screen'); // Takes user to Menu after logging in
};

// 3. Screen Switching Links
document.getElementById('toSignUp').onclick = () => navigate('signup-screen');
document.getElementById('toLogin').onclick = () => navigate('login-screen');

// 4. Initial Load
renderProducts('All');
// --- SEARCH LOGIC ---
document.getElementById('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.cat.toLowerCase().includes(term)
    );
    renderFilteredGrid(filtered);
});

function renderFilteredGrid(items) {
    const grid = document.getElementById('main-grid');
    grid.innerHTML = "";
    items.forEach(p => {
        grid.innerHTML += `
            <div class="product-card" onclick="openDetail(${p.id})">
                <img src="${p.img}">
                <h4>${p.name}</h4>
                <p style="font-size: 0.8rem; color: #cca482;">${p.cat}</p>
                <span class="price">₱${p.price}</span>
            </div>
        `;
    });
}

// --- UPDATED CART & TOTALS ---
// --- LOGIN LOGIC ---
document.getElementById('loginForm').onsubmit = (e) => {
    e.preventDefault();
    navigate('menu-screen'); // Takes user to Menu, NOT Cart
};

// --- NAVIGATION ---
function navigate(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    if(id === 'menu-screen') renderProducts('All');
}

// --- CART TOTALS ---
document.getElementById('viewCart').addEventListener('click', () => {
    const cartItemsDiv = document.getElementById('cart-items');
    cartItemsDiv.innerHTML = "";
    let subTotal = 0;
    const deliveryFee = 50;
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p style='text-align:center; padding:20px; color:#3b2416;'>Cart is empty</p>";
    }

    cart.forEach((item) => {
        subTotal += item.price;
        cartItemsDiv.innerHTML += `
            <div class="cart-item" style="color:#3b2416; display:flex; justify-content:space-between; padding:10px; border-bottom:1px solid #eee;">
                <span>${item.name}</span>
                <span>₱${item.price}</span>
            </div>
        `;
    });
    
    const finalTotal = subTotal > 0 ? (subTotal + deliveryFee) : 0;
    
    document.getElementById('sub-total').innerText = `₱${subTotal}`;
    document.getElementById('final-total').innerText = `₱${finalTotal}`;
    navigate('cart-screen');
});


