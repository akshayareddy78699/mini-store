export let cart = [];

const savedCart = localStorage.getItem("cart");

if (savedCart) {
    cart = JSON.parse(savedCart);
}
export function addToCart(id, products) {

    const existingProduct = cart.find((product) => {
        return product.id === id;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        const selectedProduct = products.find((product) => {
            return product.id === id;
        });

        cart = [
            ...cart,
            {
                ...selectedProduct,
                quantity: 1
            }
        ];
    }

    saveCart();
}
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}
export function increaseQuantity(id) {

    const product = cart.find((product) => {
        return product.id === id;
    });

    if (product) {
        product.quantity++;
        saveCart();
    }
}
export function decreaseQuantity(id) {

    const product = cart.find((product) => {
        return product.id === id;
    });

    if (product && product.quantity > 1) {
        product.quantity--;
        saveCart();
    }
}
export function removeFromCart(id) {

    cart = cart.filter((product) => {
        return product.id !== id;
    });

    saveCart();
}
// cart.js

// cart
//  ↓
// addToCart()
//  ↓
// increaseQuantity()
//  ↓
// decreaseQuantity()
//  ↓
// removeFromCart()
//  ↓
// localStorage