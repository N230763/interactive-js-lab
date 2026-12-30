
// CAMPUS CANTEEN - FOOD ORDERING SYSTEM

// 1. BASIC SETTINGS

const canteenName = "Campus Canteen";
const gstRate = 0.05;
const discountRate = 0.10;

const foodItems = [
    { id: "rice", name: "Veg Fried Rice", price: 80, category: "Meals", emoji: "🍚" },
    { id: "biryani", name: "Chicken Biryani", price: 150, category: "Meals", emoji: "🍛" },
    { id: "dosa", name: "Masala Dosa", price: 60, category: "Breakfast", emoji: "🥞" },
    { id: "sandwich", name: "Sandwich", price: 50, category: "Snacks", emoji: "🥪" },
    { id: "juice", name: "Fresh Juice", price: 40, category: "Drinks", emoji: "🧃" }
];

let cart = [];
let selectedCategory = "All";


// 2. CALCULATION FUNCTIONS

function calculateTotal(price, quantity) {
    return price * quantity;
}

const calculateGST = function(amount) {
    return amount * gstRate;
};

const calculateDiscount = (amount) => amount * discountRate;

function formatMoney(amount) {
    return "₹" + amount.toFixed(2);
}


// 3. INITIALIZE WEBSITE

document.addEventListener("DOMContentLoaded", function() {

    // Add to Cart buttons
    document.querySelectorAll(".add-to-cart").forEach(function(button) {

        button.addEventListener("click", function() {
            addToCart(button.dataset.id);
        });

    });


    // Food search
    const foodSearch = document.getElementById("foodSearch");

    if (foodSearch) {
        foodSearch.addEventListener("input", filterFood);
    }


    // Category filters
    document.querySelectorAll(".filter-btn").forEach(function(button) {

        button.addEventListener("click", function() {

            selectedCategory = button.dataset.category;

            document.querySelectorAll(".filter-btn").forEach(function(btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            filterFood();

        });

    });


    // Place Order button
    const orderButton = document.getElementById("orderBtn");

    if (orderButton) {
        orderButton.addEventListener("click", placeOrder);
    }


    // Initial cart display
    renderCart();


    // Welcome animation
    startTypingEffect();


    // AOS animation
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 1000,
            once: true
        });
    }


    // Vanilla Tilt animation
    if (typeof VanillaTilt !== "undefined") {

        VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.3
        });

    }

    console.log(canteenName + " is ready!");

});


// 4. ADD FOOD TO CART

function addToCart(itemId) {

    const selectedItem = foodItems.find(function(item) {
        return item.id === itemId;
    });

    if (!selectedItem) return;

    const existingItem = cart.find(function(item) {
        return item.id === itemId;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...selectedItem,
            quantity: 1
        });

    }

    renderCart();

}


// 5. CHANGE FOOD QUANTITY

function changeQuantity(itemId, amount) {

    const item = cart.find(function(cartItem) {
        return cartItem.id === itemId;
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeItem(itemId);
        return;

    }

    renderCart();

}


// 6. REMOVE FOOD FROM CART

function removeItem(itemId) {

    cart = cart.filter(function(item) {
        return item.id !== itemId;
    });

    renderCart();

}


// 7. DISPLAY CART AND CALCULATE BILL

function renderCart() {

    const cartItems = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");

    if (!cartItems || !emptyCart) return;

    cartItems.innerHTML = "";

    let subtotal = 0;
    let totalQuantity = 0;


    // Display each cart item
    cart.forEach(function(item) {

        const itemSubtotal = calculateTotal(item.price, item.quantity);

        subtotal += itemSubtotal;
        totalQuantity += item.quantity;

        const row = document.createElement("div");

        row.className = "cart-row";

        row.innerHTML = `
            <span class="cart-item-name">
                ${item.emoji} ${item.name}<br>
                ₹${item.price} each
            </span>

            <span class="qty-controls">

                <button type="button"
                    data-action="minus"
                    data-id="${item.id}">−</button>

                <b>${item.quantity}</b>

                <button type="button"
                    data-action="plus"
                    data-id="${item.id}">+</button>

            </span>

            <span>

                <b class="cart-item-price">
                    ${formatMoney(itemSubtotal)}
                </b><br>

                <button class="remove-item"
                    type="button"
                    data-action="remove"
                    data-id="${item.id}">✕</button>

            </span>
        `;

        cartItems.appendChild(row);

    });


    // Empty cart message
    emptyCart.hidden = cart.length > 0;


    // Update header cart count
    document.getElementById("headerCartCount").textContent = totalQuantity;


    // Calculate bill
    const gst = calculateGST(subtotal);

    const discount = calculateDiscount(subtotal);

    const finalAmount = subtotal + gst - discount;


    // Display bill
    document.getElementById("subtotal").textContent =
        formatMoney(subtotal);

    document.getElementById("gstAmount").textContent =
        formatMoney(gst);

    document.getElementById("discountAmount").textContent =
        "−" + formatMoney(discount);

    document.getElementById("finalTotal").textContent =
        formatMoney(finalAmount);


    // Quantity and remove button events
    cartItems.querySelectorAll("button[data-action]").forEach(function(button) {

        button.addEventListener("click", function() {

            const id = button.dataset.id;
            const action = button.dataset.action;

            if (action === "plus") {
                changeQuantity(id, 1);
            }

            else if (action === "minus") {
                changeQuantity(id, -1);
            }

            else if (action === "remove") {
                removeItem(id);
            }

        });

    });

}


// 8. SEARCH AND CATEGORY FILTER

function filterFood() {

    const searchText = document.getElementById("foodSearch")
        .value.toLowerCase().trim();

    document.querySelectorAll(".food-card").forEach(function(card) {

        const item = foodItems.find(function(food) {
            return food.id === card.dataset.foodCard;
        });

        if (!item) return;

        const matchesSearch =
            item.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        card.hidden = !(matchesSearch && matchesCategory);

    });

}


// 9. PLACE ORDER

function placeOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty. Please add food items first.");

        return;

    }


    const customerName = prompt("Please enter your name:");

    if (customerName === null) {
        return;
    }

    if (customerName.trim() === "") {

        alert("Please enter a valid customer name.");

        return;

    }


    const finalTotal = document.getElementById("finalTotal").textContent;


    const confirmed = confirm(
        "Dear " + customerName.trim() +
        ", your total is " + finalTotal +
        ". Do you want to place this order?"
    );


    if (!confirmed) {

        document.getElementById("orderStatus").textContent =
            "You cancelled the order.";

        return;

    }


    // Generate order ID
    const orderId = Math.floor(10000 + Math.random() * 90000);


    // Order details
    const orderDetails = {

        orderId: orderId,
        customer: customerName.trim(),
        items: cart.map(function(item) {
            return {
                name: item.name,
                quantity: item.quantity,
                price: item.price
            };
        }),
        total: finalTotal,
        status: "Success"

    };


    // Custom event
    document.dispatchEvent(
        new CustomEvent("orderPlaced", {
            detail: orderDetails
        })
    );


    // Display order confirmation
    document.getElementById("orderStatus").textContent =
        "✓ Order #" + orderId +
        " placed successfully. Thank you, " +
        customerName.trim() + "!";


    alert(
        "Thank you, " + customerName.trim() +
        "! Your order #" + orderId +
        " was placed successfully."
    );


    // Clear cart after successful order
    cart = [];

    renderCart();

}


// 10. TYPEWRITER EFFECT

function startTypingEffect() {

    const app = document.getElementById("typing-text");

    if (!app) return;

    const words = [
        "Welcome to RGUKT Canteen Campus!",
        "Order Your Favourite Food!"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        app.textContent = currentWord.substring(0, charIndex);


        if (!deleting) {

            charIndex++;

            if (charIndex > currentWord.length) {

                deleting = true;

                setTimeout(typeEffect, 1000);

                return;

            }

        } else {

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                wordIndex = (wordIndex + 1) % words.length;

            }

        }

        setTimeout(typeEffect, deleting ? 40 : 100);

    }

    typeEffect();

}


// 11. ORDER EVENT LISTENER

document.addEventListener("orderPlaced", function(event) {

    console.log("Order Details:", event.detail);

});

// Particles.js Header Background
if (
    document.getElementById("header-particles") &&
    typeof particlesJS !== "undefined"
) {
    particlesJS("header-particles", {

        particles: {
            number: {
                value: 60,
                density: {
                    enable: true,
                    value_area: 800
                }
            },

            color: {
                value: "#20f5f5"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.5,
                random: true
            },

            size: {
                value: 3,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 150,
                color: "#20f5f5",
                opacity: 0.4,
                width: 1
            },

            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out"
            }
        },

        interactivity: {
            detect_on: "canvas",

            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                },

                resize: true
            },

            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.7
                    }
                },

                push: {
                    particles_nb: 4
                }
            }
        },

        retina_detect: true
    });
}

// Particles.js Menu Background
if (
    document.getElementById("menu-particles") &&
    typeof particlesJS !== "undefined"
) {
    particlesJS("menu-particles", {

        particles: {
            number: {
                value: 45,
                density: {
                    enable: true,
                    value_area: 800
                }
            },

            color: {
                value: "#20f555"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.4,
                random: true
            },

            size: {
                value: 3,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 130,
                color: "#20f5f5",
                opacity: 0.3,
                width: 1
            },

            move: {
                enable: true,
                speed: 1.5,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out"
            }
        },

        interactivity: {
            detect_on: "canvas",

            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                },

                resize: true
            },

            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.6
                    }
                },

                push: {
                    particles_nb: 3
                }
            }
        },

        retina_detect: true
    });
}