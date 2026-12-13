/** @type {HTMLInputElement} */
let email=document.querySelector("#email-addr")
let password=document.querySelector("#email-password")
let login_btn=document.querySelector("#login-btn")


login_btn.addEventListener("click",()=>{
    let em=email.value;
    if (email.value==""||!em.endsWith("@gmail.com")) {
        console.error(em);
        alert("please enter email")
        return;
    }

    if (password.value === "") {
        console.error("Please Enter Password");
        alert("please enter password")
        return;
    }
    console.log(email.value)

    window.location.href="./index.html"


})




