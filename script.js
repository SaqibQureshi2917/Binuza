document.addEventListener("DOMContentLoaded", () => {
    let signupBtn = document.getElementById("signupbtn");
    let loginBtn = document.getElementById("signinbtn");
    // let logoutBtn = document.getElementById("logoutBtn");
    let loginForm = document.getElementById("login-form");

    if (signupBtn) {
        signupBtn.addEventListener("click", (e) => {
            e.preventDefault();
            window.location.href = "./signin.html";
        });
    }

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            console.log("Form submitted, event type:", e.type);
            window.location.href = "./website.html";
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            window.location.href = "./signup.html";
        });
    }
});
