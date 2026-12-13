let email_addr = document.querySelector("#email-addr");
let email_password = document.querySelector("#email-password");
let login_btn = document.querySelector("#login-btn");

login_btn.addEventListener("click", () => {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let email = email_addr.value.trim().toLowerCase();
    let pass = email_password.value;

    if (email === "") {
        alert("Please enter your email");
    }

    else if (pass === "") {
        alert("Please enter your password");
    }

    else {

        let user = users.find(
            u => u.email.toLowerCase() === email
        );

        if (!user) {
            alert("Email not found. Please register");
        }

        else if (user.password !== pass) {
            alert("Incorrect password");
        }

        else if (user.status !== "Active") {
            alert("Your account is inactive");
        }

        else if (user.role !== "Admin" && user.role !== "Customer") {
            alert("Invalid account role");
        }

        else {

            // Create login session

            let loggedInUser = {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                role: user.role
            };

            sessionStorage.setItem(
                "loggedInUser",
                JSON.stringify(loggedInUser)
            );

            // Redirect based on role

            if (user.role === "Admin") {
                alert("Welcome Admin!");
                window.location.href = "./admin.html";
            }

            else if (user.role === "Customer") {
                alert("Welcome " + user.fullName);
                window.location.href = "./index.html";
            }
        }
    }
});