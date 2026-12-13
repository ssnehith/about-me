let cart_quantity=document.querySelector("#cart-quantity");

let search_btn=document.querySelector("#search-btn");

let images = document.querySelectorAll(".banner img");

let index = 0;

// setInterval(function () {

//     images[index].style.display = "none";

//     index++;

//     if (index >= images.length) {
//         index = 0;
//     }

//     images[index].style.display = "block";

// }, 2000);

let banner = document.querySelector(".banner");

setInterval(function () {
    banner.appendChild(banner.firstElementChild);
}, 2000);


let account = document.querySelector("#login");
let logout_btn = document.querySelector("#logout-btn");

let currentUser = JSON.parse(
    sessionStorage.getItem("loggedInUser")
);

if (currentUser) {

    account.textContent = "👤 " + currentUser.fullName;

    logout_btn.hidden = false;

    account.removeAttribute("href");
}

logout_btn.addEventListener("click", () => {

    sessionStorage.removeItem("loggedInUser");

    alert("Logged out successfully!");

    window.location.href = "./login.html";
});
