let account_name = document.querySelector("#account_name");

let user = JSON.parse(sessionStorage.getItem("loggedInUser"));

if (user) {
    account_name.textContent = "👤 " + user.fullname;
}

let prod1 = document.querySelector("#add-prod1");
let prod2 = document.querySelector("#add-prod2");
let prod3 = document.querySelector("#add-prod3");

let cart = document.querySelector("#cart");

let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

// Calculate existing cart count

let count = 0;

for (let i = 0; i < cartItems.length; i++) {
    if (user && cartItems[i].customerId === user.id) {
        count += cartItems[i].quantity;
    }
}

cart.textContent = "🛒 Cart (" + count + ")";


// Add to Cart function

function addToCart(id, name, price, image) {

    if (!user) {
        alert("Please login first");
        window.location.href = "./login.html";
        return;
    }

    let product = {
        id: id,
        customerId: user.id,
        name: name,
        price: price,
        image: image,
        quantity: 1
    };

    let existingProduct = cartItems.find(
        item => item.id === product.id &&
                item.customerId === user.id
    );

    if (existingProduct) {
        existingProduct.quantity++;
    }
    else {
        cartItems.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cartItems));

    count++;

    cart.textContent = "🛒 Cart (" + count + ")";
}


// Product 1

prod1.addEventListener("click", () => {
    addToCart(101, "Wireless Headphones", 1499, "./hp.jpeg");
});


// Product 2

prod2.addEventListener("click", () => {
    addToCart(102, "Smart Watch", 2499, "./sw.jpeg");
});


// Product 3

prod3.addEventListener("click", () => {
    addToCart(103, "Casual Sneakers", 999, "./sh.jpeg");
});


// Place Order

cart.addEventListener("click", () => {

    if (!user) {
        alert("Please login first");
        return;
    }

    let customerCart = cartItems.filter(
        item => item.customerId === user.id
    );

    if (customerCart.length === 0) {
        alert("Your cart is empty");
        return;
    }

    let total = 0;
    let orderSummary = "";

    for (let i = 0; i < customerCart.length; i++) {

        let item = customerCart[i];

        total += item.price * item.quantity;

        orderSummary += item.name + " x " + item.quantity
                     + " = ₹" + item.price * item.quantity
                     + "\n";
    }

    let confirmation = confirm(
        "Order Summary\n\n" +
        orderSummary +
        "\nTotal Amount: ₹" + total +
        "\n\nConfirm your order?"
    );

    if (confirmation) {

        let orders = JSON.parse(
            localStorage.getItem("orders")
        ) || [];

        let order = {
            orderId: Date.now(),
            customerId: user.id,
            customerName: user.fullname,
            email: user.email,
            phone: user.phone,
            products: customerCart,
            totalAmount: total,
            orderDate: new Date().toLocaleString(),
            status: "Placed"
        };

        orders.push(order);

        localStorage.setItem(
            "orders", JSON.stringify(orders)
        );

        // Remove current customer's cart items

        cartItems = cartItems.filter(
            item => item.customerId !== user.id
        );

        localStorage.setItem(
            "cart", JSON.stringify(cartItems)
        );

        // Reset cart count

        count = 0;

        cart.textContent = "🛒 Cart (0)";

        alert(
            "Order placed successfully!" +
            "\nOrder ID: " + order.orderId +
            "\nTotal Amount: ₹" + total
        );
    }

});