let fullname = document.querySelector("#fullname");
let email = document.querySelector("#email");
let phone = document.querySelector("#phone");
let password = document.querySelector("#password");
let checkPassword = document.querySelector("#check-password");
let checkbox = document.querySelector("#checkbox");
let button = document.querySelector("#button");

    let users=JSON.parse(localStorage.getItem("users"))|| [];
    
    if (!users.some(user => user.role === "Admin")) {

        let admin = {
            id: Date.now(),
            fullname: "admin",
            email: "admin@gmail.com",
            phone: "9000000000",
            password: "Admin@123",
            role: "Admin",
            status: "Active",
            registeredDate: new Date().toLocaleDateString()
        };

        users.push(admin);

        localStorage.setItem("users", JSON.stringify(users));
    }

button.addEventListener("click", () => {
    let fn = fullname.value;
    let em = email.value;
    let ph = phone.value;
    let pw = password.value;
    let cp = checkPassword.value;
    let cb = checkbox.checked;

    if(fn.trim()===""){
        alert("Must not be empty or contain only spaces")
    }
    else if(fn.trim().length<3){
        alert("Minimum 3 characters")
    }
    else if(/[0-9]/.test(fn)){
        alert("Must not contain numbers")
    }
    else if(em.trim()===""){
        alert("Email must not be empty")
    }
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){
        alert("Invalid email address");
    }
    else if(users.some(user => user.email === em)){
        alert("Must not already be registered")
    }
    else if(!/^[0-9]+$/.test(ph)){
        alert("No letters or special characters");
    }
    else if(ph.length !== 10){
        alert("Phone number must contain exactly 10 digits");
    }
    else if(pw.length<8){
        alert("Minimum 8 characters");
    }
    else if(!/[A-Z]/.test(pw)){
        alert("At least one uppercase letter")
    }
    else if(!/[a-z]/.test(pw)){
        alert("At least one lowercase letter")
    }
    else if(!/[0-9]/.test(pw)){
        alert("At least one number")
    }
    else if(!/[^a-zA-Z0-9\s]/.test(pw)){
        alert("At least one special character")
    }
    else if(!(pw===cp)){
        alert("Must match the original password");
    }
    else if(!cb){
        alert("Checkbox must be selected")
    }
    else {
        let user = {
            id: Date.now(),
            fullname: fn,
            email: em,
            phone: ph,
            password: pw,
            role: "Customer",
            status: "Active",
            registeredDate: new Date().toLocaleDateString()
        };

        users.push(user);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful!");

        window.location.href = "./login.html";
    }
})