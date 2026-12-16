let users = JSON.parse(localStorage.getItem("users")) || [];
let cust_count = document.querySelector("#cust-count");

let count_cust = 0;

for (let index = 0; index < users.length; index++) {
    if (users[index].role === "Customer") {
       count_cust++;
    }
}

cust_count.textContent = count_cust;

