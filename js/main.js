// --- Mobile Navigation ---
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// --- Cart Logic ---
const getCart = () => JSON.parse(localStorage.getItem('zaiqaCart')) || [];
const saveCart = (cart) => localStorage.setItem('zaiqaCart', JSON.stringify(cart));

const updateCartCount = () => {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
};

const addToCart = (id) => {
    const item = menuData.find(i => i.id === id);
    if (!item) return;

    let cart = getCart();
    const existing = cart.find(i => i.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    saveCart(cart);
    updateCartCount();

    // Optional: Toast notification could be added here
    alert(`${item.name} added to cart!`);
};

const updateQty = (id, change) => {
    let cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += change;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart(cart);
    updateCartCount();
    // Use a custom event to notify the cart page to re-render
    window.dispatchEvent(new Event('cartUpdated'));
};

const clearCart = () => {
    localStorage.removeItem('zaiqaCart');
    updateCartCount();
    window.dispatchEvent(new Event('cartUpdated'));
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});
