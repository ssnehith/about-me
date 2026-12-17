let users = JSON.parse(localStorage.getItem("users")) || [];

let orders = JSON.parse(localStorage.getItem("orders")) || [];

let cust_count = document.querySelector("#cust-count");
let prod_count = document.querySelector("#prod-count");
let order_count = document.querySelector("#order-count");
let rev_count = document.querySelector("#rev-count");


// Total Customers

let count_cust = 0;

for (let i = 0; i < users.length; i++) {

    if (users[i].role === "Customer") {
        count_cust++;
    }

}

cust_count.textContent = count_cust;


// Total Products

prod_count.textContent = 3;


// Total Orders

order_count.textContent = orders.length;


// Total Revenue

let revenue = 0;

for (let i = 0; i < orders.length; i++) {

    revenue += orders[i].totalAmount;

}

rev_count.textContent = "₹" + revenue;