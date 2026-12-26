// Campus Canteen - Interactive JavaScript Lab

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
let cartListenerActive = true;

// Function declaration
function calculateTotal(price, quantity) {
  return price * quantity;
}

// Function expression
const calculateGST = function(amount) {
  return amount * gstRate;
};

// Arrow function
const calculateDiscount = (amount) => amount * discountRate;

// Function without parameters
function welcomeCustomer() {
  console.log("Welcome to " + canteenName);
}

// Function with parameters
function showItem(item, quantity) {
  return item + " x " + quantity;
}

// Global scope
const scopeCanteenName = "RGUKT Campus Canteen";

// IIFE
(function initializeCanteen() {
  console.log("Canteen Application Initialized");
  welcomeCustomer();
})();

document.addEventListener("DOMContentLoaded", function() {

  document.getElementById("scopeBtn").addEventListener("click", exploreScope);

  // Function demonstrations
  document.querySelectorAll(".function-demo").forEach(function(button) {
    button.addEventListener("click", function() {
      runFunctionDemo(button.dataset.function);
    });
  });

  // Mouse events
  const mouseTest = document.getElementById("mouseTest");
  const mouseOutput = document.getElementById("mouseOutput");

  mouseTest.addEventListener("click", () =>
    mouseOutput.textContent = "Click event detected!");

  mouseTest.addEventListener("dblclick", () =>
    mouseOutput.textContent = "Double-click event detected!");

  mouseTest.addEventListener("mouseover", () =>
    mouseOutput.textContent = "Mouse entered the button.");

  mouseTest.addEventListener("mouseout", () =>
    mouseOutput.textContent = "Mouse left the button.");

  mouseTest.addEventListener("mousedown", () =>
    mouseTest.style.transform = "scale(.96)");

  mouseTest.addEventListener("mouseup", () =>
    mouseTest.style.transform = "scale(1)");

  // Keyboard events
  const keyInput = document.getElementById("keyInput");

  keyInput.addEventListener("keydown", function(event) {
    document.getElementById("keyOutput").textContent =
      "Key down: " + event.key;
  });

  keyInput.addEventListener("keyup", function(event) {
    document.getElementById("keyOutput").textContent =
      "Key released: " + event.key;
  });

  // Form events
  const eventName = document.getElementById("eventName");

  eventName.addEventListener("focus", () =>
    eventName.classList.add("focused"));

  eventName.addEventListener("blur", () =>
    eventName.classList.remove("focused"));

  document.getElementById("eventForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formOutput").textContent =
      "Form submitted. Hello, " + eventName.value + "!";
  });

  // DOM onclick property
  document.getElementById("triggerBtn").onclick = function() {
    document.getElementById("triggerOutput").textContent =
      "DOM onclick property: event triggered!";
  };

  // addEventListener and removeEventListener
  const eventTargetBtn = document.getElementById("eventTargetBtn");

  function targetMessage() {
    document.getElementById("triggerOutput").textContent =
      "addEventListener(): target button clicked.";
  }

  eventTargetBtn.addEventListener("click", targetMessage);

  document.getElementById("removeListenerBtn").addEventListener("click", function() {
    eventTargetBtn.removeEventListener("click", targetMessage);

    document.getElementById("triggerOutput").textContent =
      "Event listener removed. Click the target button to test.";
  });

  // Programmatic click()
  document.getElementById("autoAddBtn").addEventListener("click", function() {
    document.querySelector('.add-to-cart[data-id="rice"]').click();

    document.getElementById("triggerOutput").textContent =
      "click(): Veg Fried Rice was automatically added.";
  });

  // dispatchEvent and CustomEvent
  document.getElementById("customEventBtn").addEventListener("click", function() {

    const cartElement = document.getElementById("cartItems");

    cartElement.dispatchEvent(new Event("itemAdded"));

    const orderEvent = new CustomEvent("orderPlaced", {
      detail: {
        orderId: Date.now(),
        status: "Demo Success"
      }
    });

    document.dispatchEvent(orderEvent);
  });

  document.getElementById("cartItems").addEventListener("itemAdded", function() {
    document.getElementById("triggerOutput").textContent =
      "dispatchEvent(): Cart updated event received!";
  });

  document.addEventListener("orderPlaced", function(event) {
    console.log("Custom order event:", event.detail);
  });

  // Popup boxes
  document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Welcome to " + canteenName + "!");
  });

  document.getElementById("confirmBtn").addEventListener("click", function() {
    const answer = confirm("Would you like to confirm a sample order?");

    document.getElementById("popupOutput").textContent =
      answer ? "You confirmed the sample order." :
      "You cancelled the sample order.";
  });

  document.getElementById("promptBtn").addEventListener("click", askCustomerName);

  // Add to cart
  document.querySelectorAll(".add-to-cart").forEach(function(button) {
    button.addEventListener("click", function() {
      addToCart(button.dataset.id);
    });
  });

  // Search
  document.getElementById("foodSearch").addEventListener("input", filterFood);
  document.getElementById("foodSearch").addEventListener("keyup", filterFood);

  // Category filters
  document.querySelectorAll(".filter-btn").forEach(function(button) {
    button.addEventListener("click", function() {

      selectedCategory = button.dataset.category;

      document.querySelectorAll(".filter-btn").forEach(btn =>
        btn.classList.remove("active"));

      button.classList.add("active");

      filterFood();
    });
  });

  document.getElementById("orderBtn").addEventListener("click", placeOrder);

  // Window events
  window.addEventListener("resize", () =>
    console.log("Window resized:", window.innerWidth));

  window.addEventListener("scroll", () => {});

  renderCart();

  console.log("DOMContentLoaded: page is ready.");
});

// Inline onclick function
function showInlineMessage() {
  document.getElementById("triggerOutput").textContent =
    "Inline onclick attribute: showInlineMessage() executed!";
}

// Scope demonstration
function exploreScope() {

  let output = "Global scope: " + scopeCanteenName + "\n";

  function calculateSampleBill() {

    let total = 500;

    output += "Function scope total: ₹" + total + "\n";

    function displayLexicalTotal() {
      output += "Lexical scope reads outer total: ₹" + total + "\n";
    }

    displayLexicalTotal();
  }

  if (true) {

    let discount = 50;
    const gst = 5;

    output += "Block scope discount: ₹" + discount +
      ", GST rate: " + gst + "%\n";
  }

  var oldStyleVariable = "var can be function-scoped";
  let changeableQuantity = 2;
  const fixedFoodPrice = 80;

  output += oldStyleVariable + "\n";

  output += "let quantity: " + changeableQuantity +
    " | const price: ₹" + fixedFoodPrice;

  calculateSampleBill();

  document.getElementById("scopeOutput").textContent = output;

  console.log(output);
}

// Function demonstrations
function runFunctionDemo(type) {

  const result = document.getElementById("functionOutput");

  if (type === "declaration") {

    result.textContent =
      "Function Declaration: calculateTotal(100, 2) = ₹" +
      calculateTotal(100, 2);

  } else if (type === "expression") {

    result.textContent =
      "Function Expression: GST on ₹500 = ₹" +
      calculateGST(500).toFixed(2);

  } else if (type === "arrow") {

    result.textContent =
      "Arrow Function: 10% discount on ₹500 = ₹" +
      calculateDiscount(500).toFixed(2);

  } else if (type === "anonymous") {

    (function() {
      result.textContent =
        "Anonymous callback executed after button click!";
    })();

  } else if (type === "iife") {

    (function() {
      result.textContent =
        "IIFE executed immediately: application initialized!";
    })();
  }

  console.log(result.textContent);
}

// Add food to cart
function addToCart(itemId) {

  const selectedItem = foodItems.find(item => item.id === itemId);

  if (!selectedItem) return;

  const existingItem = cart.find(item => item.id === itemId);

  if (existingItem) {

    existingItem.quantity += 1;

  } else {

    cart.push({
      ...selectedItem,
      quantity: 1
    });
  }

  renderCart();

  document.getElementById("cartItems").dispatchEvent(new Event("itemAdded"));
}

// Change quantity
function changeQuantity(itemId, amount) {

  const item = cart.find(cartItem => cartItem.id === itemId);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(cartItem => cartItem.id !== itemId);
  }

  renderCart();
}

// Remove item
function removeItem(itemId) {

  cart = cart.filter(item => item.id !== itemId);

  renderCart();
}

// Display cart and calculate bill
function renderCart() {

  const cartItems = document.getElementById("cartItems");
  const emptyCart = document.getElementById("emptyCart");

  cartItems.innerHTML = "";

  let subtotal = 0;
  let totalQuantity = 0;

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
        <button type="button" data-action="minus" data-id="${item.id}">−</button>
        <b>${item.quantity}</b>
        <button type="button" data-action="plus" data-id="${item.id}">+</button>
      </span>

      <span>
        <b class="cart-item-price">₹${itemSubtotal}</b><br>
        <button class="remove-item" type="button"
        data-action="remove" data-id="${item.id}">✕</button>
      </span>`;

    cartItems.appendChild(row);
  });

  emptyCart.hidden = cart.length > 0;

  document.getElementById("headerCartCount").textContent = totalQuantity;

  const gst = calculateGST(subtotal);
  const discount = calculateDiscount(subtotal);

  const finalAmount = subtotal + gst - discount;

  document.getElementById("subtotal").textContent = formatMoney(subtotal);
  document.getElementById("gstAmount").textContent = formatMoney(gst);

  document.getElementById("discountAmount").textContent =
    "−" + formatMoney(discount);

  document.getElementById("finalTotal").textContent =
    formatMoney(finalAmount);

  cartItems.querySelectorAll("button[data-action]").forEach(function(button) {

    button.addEventListener("click", function() {

      const id = button.dataset.id;

      if (button.dataset.action === "plus") changeQuantity(id, 1);

      if (button.dataset.action === "minus") changeQuantity(id, -1);

      if (button.dataset.action === "remove") removeItem(id);
    });
  });

  console.log("Cart recalculated. Subtotal:", subtotal,
    "GST:", gst, "Discount:", discount);
}

// Format price
function formatMoney(amount) {
  return "₹" + amount.toFixed(2);
}

// Search and category filter
function filterFood() {

  const searchText = document.getElementById("foodSearch")
    .value.toLowerCase().trim();

  document.querySelectorAll(".food-card").forEach(function(card) {

    const item = foodItems.find(food =>
      food.id === card.dataset.foodCard);

    const matchesSearch = item.name.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    card.hidden = !(matchesSearch && matchesCategory);
  });
}

// Prompt popup
function askCustomerName() {

  const name = prompt("Please enter your name:");

  if (name !== null && name.trim() !== "") {

    document.getElementById("popupOutput").textContent =
      "Hello, " + name.trim() + "!";

    return name.trim();
  }

  document.getElementById("popupOutput").textContent =
    "Name was not entered.";

  return null;
}

// Place order
function placeOrder() {

  if (cart.length === 0) {

    alert("Your cart is empty. Please add food items first.");

    return;
  }

  const customerName = prompt("Please enter your name:");

  if (customerName === null || customerName.trim() === "") {

    document.getElementById("orderStatus").textContent =
      "Order cancelled: customer name is required.";

    return;
  }

  const confirmed = confirm(
    "Dear " + customerName.trim() +
    ", your total is " +
    document.getElementById("finalTotal").textContent +
    ". Do you want to place this order?"
  );

  if (!confirmed) {

    document.getElementById("orderStatus").textContent =
      "You cancelled the order.";

    return;
  }

  const orderId = Math.floor(10000 + Math.random() * 90000);

  const orderDetails = {
    orderId: orderId,
    customer: customerName.trim(),
    status: "Success"
  };

  document.dispatchEvent(
    new CustomEvent("orderPlaced", { detail: orderDetails })
  );

  alert(
    "Thank you, " + customerName.trim() +
    "! Your order #" + orderId + " was placed successfully."
  );

  document.getElementById("orderStatus").textContent =
    "✓ Order #" + orderId +
    " placed successfully. Thank you, " + customerName.trim() + "!";

  cart = [];

  renderCart();

}
// TOPIC INFORMATION

const topicDetails = {
// FUNCTIONS

declaration: {
    title: "Function Declaration",
    definition: "A function declared using the function keyword.",
    description: "It can be called before or after its declaration.",
    example: 'function add() {\n console.log(10 + 20);\n}\nadd();',
    output: "30"
},

expression: {
    title: "Function Expression",
    definition: "A function stored inside a variable.",
    description: "It is called using the variable name.",
    example: 'let add = function() {\n console.log(10 + 20);\n};\nadd();',
    output: "30"
},

arrow: {
    title: "Arrow Function",
    definition: "A shorter way to write a function using =>.",
    description: "It provides a simple and short function syntax.",
    example: 'let add = () => {\n console.log(10 + 20);\n};\nadd();',
    output: "30"
},

anonymous: {
    title: "Anonymous Function",
    definition: "A function without a name.",
    description: "It is commonly used as a callback function.",
    example: 'setTimeout(function() {\n console.log("Hello");\n}, 1000);',
    output: "Hello"
},

iife: {
    title: "IIFE",
    definition: "IIFE stands for Immediately Invoked Function Expression.",
    description: "It executes immediately after it is created.",
    example: '(function() {\n console.log("Welcome");\n})();',
    output: "Welcome"
},

    // VARIABLES
    var: {
        title: "var Variable",
        definition: "var is used to declare a variable in JavaScript.",
        description: "It is function scoped and can be redeclared and updated.",
        example: 'var name = "Ravi";\nconsole.log(name);',
        output: "Ravi"
    },

    let: {
        title: "let Variable",
        definition: "let is used to declare a block-scoped variable.",
        description: "It can be updated but cannot be redeclared in the same scope.",
        example: "let age = 20;\nage = 21;\nconsole.log(age);",
        output: "21"
    },

    const: {
        title: "const Variable",
        definition: "const is used to declare a constant variable.",
        description: "It cannot be reassigned after declaration.",
        example: 'const college = "RGUKT";\nconsole.log(college);',
        output: "RGUKT"
    },

    // SCOPES
    global: {
        title: "Global Scope",
        definition: "A variable declared outside all functions has global scope.",
        description: "It can be accessed from different parts of the script, subject to JavaScript scope rules.",
        example: 'let college = "RGUKT";\nfunction show() {\n console.log(college);\n}\nshow();',
        output: "RGUKT"
    },

    functionScope: {
        title: "Function Scope",
        definition: "Variables declared inside a function are available within that function.",
        description: "They cannot normally be accessed outside the function.",
        example: 'function show() {\n let name = "Ravi";\n console.log(name);\n}\nshow();',
        output: "Ravi"
    },

    block: {
        title: "Block Scope",
        definition: "A block is a group of statements inside curly braces.",
        description: "Variables declared with let and const inside a block are available only inside that block.",
        example: 'if (true) {\n let x = 10;\n console.log(x);\n}',
        output: "10"
    },

    lexical: {
        title: "Lexical Scope",
        definition: "Inner functions can access variables of their outer functions.",
        description: "JavaScript checks the surrounding scope to find a variable.",
        example: 'function outer() {\n let x = 10;\n function inner() {\n  console.log(x);\n }\n inner();\n}\nouter();',
        output: "10"
    },

    // EVENTS
    mouse: {
        title: "Mouse Events",
        definition: "Mouse events occur when the user performs actions using a mouse.",
        description: "Examples include click, dblclick, mouseover, mouseout, mousedown, mouseup and mousemove.",
        example: 'button.addEventListener("click", function() {\n alert("Button clicked");\n});',
        output: "Button clicked"
    },

    keyboard: {
        title: "Keyboard Events",
        definition: "Keyboard events occur when the user presses or releases a key.",
        description: "keydown occurs when a key is pressed and keyup occurs when it is released.",
        example: 'document.addEventListener("keydown", function(event) {\n console.log(event.key);\n});',
        output: "Displays the pressed key."
    },

    form: {
        title: "Form Events",
        definition: "Form events occur when the user interacts with form elements.",
        description: "Examples include submit, input, change, focus and blur.",
        example: 'form.addEventListener("submit", function(event) {\n event.preventDefault();\n console.log("Form submitted");\n});',
        output: "Form submitted"
    },

    window: {
        title: "Window Events",
        definition: "Window events occur due to browser window actions.",
        description: "Examples include load, DOMContentLoaded, resize and scroll.",
        example: 'window.addEventListener("resize", function() {\n console.log("Window resized");\n});',
        output: "Window resized"
    },

    // EVENT TRIGGERS
    inline: {
        title: "Inline onclick",
        definition: "An event handler written directly inside an HTML element.",
        description: "It executes a JavaScript function when the element is clicked.",
        example: '<button onclick="show()">Click</button>',
        output: "Function executed"
    },

    dom: {
        title: "DOM onclick",
        definition: "The onclick property assigns a click handler to an HTML element.",
        description: "It handles the click event using JavaScript.",
        example: 'button.onclick = function() {\n alert("Clicked");\n};',
        output: "Clicked"
    },

    add: {
        title: "addEventListener()",
        definition: "It attaches an event handler to an element.",
        description: "It allows us to listen for different events.",
        example: 'button.addEventListener("click", function() {\n console.log("Clicked");\n});',
        output: "Clicked"
    },

    remove: {
        title: "removeEventListener()",
        definition: "It removes an event handler from an element.",
        description: "We must use the same function reference that was added.",
        example: 'function show() {\n alert("Hello");\n}\nbutton.addEventListener("click", show);\nbutton.removeEventListener("click", show);',
        output: "Event listener removed"
    },

    click: {
        title: "click()",
        definition: "The click() method programmatically triggers a click event.",
        description: "It can make an element behave as if it was clicked.",
        example: 'document.getElementById("myBtn").click();',
        output: "Click event triggered"
    },

    dispatch: {
        title: "dispatchEvent()",
        definition: "It manually dispatches an event to an element.",
        description: "It can trigger an event that has been registered on that element.",
        example: 'let event = new Event("change");\nelement.dispatchEvent(event);',
        output: "Change event triggered"
    },

    custom: {
        title: "CustomEvent",
        definition: "CustomEvent is used to create our own events.",
        description: "We can also pass extra information using the detail property.",
        example: 'let event = new CustomEvent("order", {\n detail: {name: "Ravi"}\n});\ndocument.dispatchEvent(event);',
        output: "Custom order event created"
    },

    // POPUP BOXES
    alert: {
        title: "Alert Box",
        definition: "Alert displays a message to the user.",
        description: "It contains an OK button.",
        example: 'alert("Welcome to Canteen");',
        output: "Welcome to Canteen"
    },

    confirm: {
        title: "Confirm Box",
        definition: "Confirm asks the user to confirm an action.",
        description: "It provides OK and Cancel buttons. It returns true or false.",
        example: 'let answer = confirm("Place order?");\nconsole.log(answer);',
        output: "true or false"
    },

    prompt: {
        title: "Prompt Box",
        definition: "Prompt is used to get input from the user.",
        description: "It displays a text box with OK and Cancel buttons.",
        example: 'let name = prompt("Enter your name");\nconsole.log(name);',
        output: "Displays the entered name."
    }
};


// DISPLAY TOPIC INFORMATION

function showTopic(type, outputId) {

    let topic = topicDetails[type];

    if (!topic) return;

    document.getElementById(outputId).innerHTML = `
        <h3>${topic.title}</h3>

        <p><b>Definition:</b> ${topic.definition}</p>

        <p><b>Description:</b> ${topic.description}</p>

        <p><b>Example:</b></p>

        <pre>${topic.example}</pre>

        <p><b>Output:</b> ${topic.output}</p>
    `;
}


// TOPIC BUTTON CLICK

document.querySelectorAll(".topic-btn").forEach(button => {

    button.addEventListener("click", function() {

        showTopic(
            button.dataset.topic,
            button.dataset.output
        );

    });

});