let email = document.querySelector("#email-area");
let password = document.querySelector("#password-area");
let checkbox = document.querySelector("#checkbox-area");
let button = document.querySelector("#button");

let users=JSON.parse(localStorage.getItem("users"))||[]

button.addEventListener("click", () => {

    let em = String(email.value);
    let pw = password.value;
    let cb = checkbox.checked;

    if(em.trim()===""){
        alert("Email must not be empty or Email must not contain only spaces")
    }
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){
        alert("Email must have a valid format");
    }
    else if(!users.some(user => user.email === em)){
        alert("Email must exist in the registered users list");
    }
    else if(pw.trim()===""){
        alert("Password must not be empty")
    }
    else if(!users.some(user => user.email === em && user.password === pw)){
        alert("Invalid email or password");
    } 
    else {
        let user = users.find(user => user.email === em);
        console.log(user);
        if(user===undefined){
            alert("User account must exist")
        }
        else if(user.status!=="Active"){
            alert("User account status must be Active")
        }
        else if(user.role==="Admin"){
            window.location.href="./admin.html"
        }
        else if(user.role==="Customer"){
            sessionStorage.setItem("loggedInUser",JSON.stringify(user))
            window.location.href="./customer.html"
        }
        else {
            alert("Invalid user role. Access denied.");
        }
        }
});