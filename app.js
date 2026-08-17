import {
    products,
    loadProducts
} from "./products.js";


import {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
} from "./cart.js";


// DOM elements

const searchInput =
    document.getElementById("search");

const filterBtns =
    document.querySelectorAll(".filterBtn");

const productContainer =
    document.getElementById("products");

const cartContainer =
    document.getElementById("cart");

const totalElement =
    document.getElementById("total");


// Display products

function displayProducts(items) {
    const cards = items
     .map((product) => {
         return `
            <div class="card">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >
                    <h2>${product.name}</h2>

                    <p>₹${product.price}</p>

                    <p>${product.category}</p>

                    <p>${product.description}</p>

                    <button
                        class="add-cart-btn"
                        data-id="${product.id}"
                    >
                        Add to Cart
                    </button>

                </div>
            `;

        })
        .join("");


    productContainer.innerHTML = cards;


    // Add cart button events

    const addButtons =
        document.querySelectorAll(".add-cart-btn");


    addButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const id =
                Number(button.dataset.id);

            addToCart(id, products);

            displayCart();

        });

    });

}


// Display cart

function displayCart() {


    if (cart.length === 0) {

        cartContainer.innerHTML =
            "<p>Your cart is empty 🛒</p>";

        totalElement.textContent =
            "Total: ₹0";

        return;

    }


    const cartItems = cart
        .map((product) => {

            return `
                <div class="cart-item">

                    <span>
                        ${product.name}
                    </span>

                    <span>
                        ₹${product.price}
                    </span>

                    <button
                        class="decrease-btn"
                        data-id="${product.id}"
                    >
                        -
                    </button>

                    <span>
                        ${product.quantity}
                    </span>

                    <button
                        class="increase-btn"
                        data-id="${product.id}"
                    >
                        +
                    </button>

                    <button
                        class="remove-btn"
                        data-id="${product.id}"
                    >
                        Remove
                    </button>

                </div>
            `;

        })
        .join("");


    cartContainer.innerHTML = cartItems;

    cartContainer.addEventListener("click", (event) => {

    const id = Number(event.target.dataset.id);

    if (event.target.classList.contains("increase-btn")) {

        increaseQuantity(id);
        displayCart();

    }

    if (event.target.classList.contains("decrease-btn")) {

        decreaseQuantity(id);
        displayCart();

    }

    if (event.target.classList.contains("remove-btn")) {

        removeFromCart(id);
        displayCart();

    }

});

    // Calculate total

    const totalPrice = cart.reduce(
        (total, product) => {

            return total +
                product.price *
                product.quantity;

        },
        0
    );


    totalElement.textContent =
        `Total: ₹${totalPrice}`;


    


    

  

}


// Search

searchInput.addEventListener(
    "input",
    () => {

        const searchValue =
            searchInput.value
                .toLowerCase();


        const filteredProducts =
            products.filter((product) => {

                return product.name
                    .toLowerCase()
                    .includes(searchValue);

            });


        displayProducts(filteredProducts);

    }
);


// Category filters

filterBtns.forEach((button) => {

    button.addEventListener(
        "click",
        () => {

            const category =
                button.dataset.category;


            if (category === "All") {

                displayProducts(products);

            } else {

                const filteredProducts =
                    products.filter((product) => {

                        return product.category === category;

                    });


                displayProducts(
                    filteredProducts
                );

            }

        }
    );

});


// Load products from API

async function startStore() {

    productContainer.innerHTML =
        "<p>Loading products... ⏳</p>";


    const data =
        await loadProducts();


    if (data.length === 0) {

        productContainer.innerHTML = `
            <p>
                Sorry, we couldn't load
                the products. 😔
            </p>
        `;

        return;

    }


    displayProducts(data);

}


// Start application

startStore();


// Display saved cart

displayCart();