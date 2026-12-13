let full_Name=document.querySelector("#fullname");
let email_Address=document.querySelector("#register-email");
let phone_Number=document.querySelector("#register-phone");
let password=document.querySelector("#register-password");
let confirn_password=document.querySelector("#register-confirm-pass");
let checkbox=document.querySelector("#register-checkbox");
let register_Button=document.querySelector("#register-btn");

let users = JSON.parse(localStorage.getItem("users")) || [];

let admin = {
    id: 1,
    fullName: "ShopKart Admin",
    email: "admin@shopkart.com",
    phone: "",
    password: "Admin@123",
    role: "Admin",
    status: "Active",
    registeredDate: new Date().toLocaleDateString()
};

if (!users.some(u => u.role === "Admin")) {
    users.push(admin);
    localStorage.setItem("users", JSON.stringify(users));
}

register_Button.addEventListener("click",()=>{
    // console.log(full_Name.value)
    // console.log(email_Address.value)
    // console.log(phone_Number.value)
    // console.log(password.value)
    // console.log(confirn_password.value)
    // console.log(checkbox.checked)
    let name = String(full_Name.value).trim();
    let email = String(email_Address.value).trim().toLowerCase();
    let number=String(phone_Number.value);
    let pass=String(password.value);
    let confirm_pass=String(confirn_password.value);

    // Retrieve existing users
    let users = JSON.parse(localStorage.getItem("users")) || [];



    if((name=="")||(name.trim()==="")){
        alert("Must not be empty or contain only spaces")
    }
    else if(name.length<3){
        alert("Must contain at least 3 characters")
    }
    else if((email=="")||(email.trim()==="")){
        alert("Email must not be empty.")
    }
else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        alert("Must be in a valid email format")
    }
    else if(!(number.length==10)){
        alert("Must contain exactly 10 digits");
    }
    else if (/[^0-9]/.test(number)) {
        alert("Must not contain letters or special characters");
    }
    else if(pass.length<8){
        alert("Must contain at least 8 characters");
    }
    else if(!/[A-Z]/.test(pass)){
        alert("Must contain at least one uppercase letter");
    }
    else if(!/[a-z]/.test(pass)){
        alert("Must contain at least one lowercase letter");
    }
    else if(!/[0-9]/.test(pass)){
        alert("Must contain at least one number");
    }
    else if (!/[^a-zA-Z0-9\s]/.test(pass)) {
    alert("Must contain at least one special character");
    }
    else if(!(pass==confirm_pass)){
        alert("Must match the entered password");
    }
    else if(checkbox.checked==false){
        alert("User must accept the terms and conditions");
    }
    else if (users.some(u => u.email === email)) {
        alert("Email already registered");
    }
    else if (users.some(u => u.phone === number)) {
        alert("Phone number already registered");
    }
    else {

    let user={
        id :Date.now(),
        fullName: name,
        email: email,
        phone: number,
        password: pass,
        role: "Customer",
        status: "Active",
        registeredDate: new Date().toLocaleDateString()
    };

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful Please Login!");
    window.location.href="./login.html"
    }
})