const toggle = document.getElementById("themetoggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
}

if (toggle) {
    toggle.addEventListener("click", () => {
        body.classList.toggle("dark");
        localStorage.setItem(
            "theme",
            body.classList.contains("dark") ? "dark" : "light"
        );
    });
}

const contactForm = document.getElementById("contactform");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = contactForm.elements.name.value.trim();
        const email = contactForm.elements.email.value.trim();
        const message = contactForm.elements.message.value.trim();

        if (!name || !email || !message) {
            return;
        }

        alert(`Thank you, ${name}! Your message has been received.`);
        contactForm.reset();
    });
}
// Auth elements
const overlay= document.getElementById("authOverlay");
const registerForm= document.getElementById("registerForm");
const loginForm= document.getElementById("loginForm");
const forgotForm= document.getElementById("forgotForm");
const registerMsg= document.getElementById("registerMsg");
const loginMsg= document.getElementById("loginMsg");
const forgotMsg= document.getElementById("forgotmsg");
// for tarrgeted projectsGrid  
const projectsGrid= document.querySelector(".project-grid");

// Form switch
function showForm(formId){
registerForm.classList.remove("active");
loginForm.classList.remove("active");
forgotForm.classList.remove("active");
document.getElementById(formId).classList.add("active");
overlay.style.display = "flex";
}

document.querySelectorAll("[data-switch]").forEach((link)=>{
    link.addEventListener("click",()=>showForm(link.dataset.switch + "Form")) 
})
// password show or hide
document.querySelectorAll(".pass-toggle").forEach((btn)=>{
    btn.addEventListener("click",()=>{
        const input = btn.previousElementSibling;
        const cursorPos=input.selectionStart;
        if (input.type === "password") {
    input.type = "text";
    btn.textContent = "e";
} else {
    input.type = "password";
    btn.textContent = "👁";

        }
       input.focus();
       input.setSelectionRange(cursorPos,cursorPos);
    });
});

// registerForm
registerForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const user={
    name: document.getElementById("regName").value.trim(),
    email: document.getElementById("regEmail").value.trim(),
    password: document.getElementById("regPassword").value.trim(),
    };
if(!user.email || !user.password){
    registerMsg.textContent = "All fields are required";
    registerMsg.className = "auth-msg error";
    return;
}
localStorage.setItem("user", JSON.stringify(user));
registerMsg.textContent = "Registration Successfull redirecting to login"
registerMsg.className = "auth-msg success"
setTimeout(()=>showForm("loginForm"),1200);

});
// login


const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn"); // remove the space in the HTML id

function updateUI() {
    const loggedIn = localStorage.getItem("loggedIn") === "true";
    loginBtn.classList.toggle("hidden", loggedIn);
    logoutBtn.classList.toggle("hidden", !loggedIn);
    projectsGrid.classList.toggle("hidden", !loggedIn); // delete if projects should be public
}

loginBtn.addEventListener("click", () => showForm("loginForm"));

// click the dark background to close
overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.style.display = "none";
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginpassword").value.trim();
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.email !== email || user.password !== password) {
        loginMsg.textContent = "Wrong email or password";
        loginMsg.className = "auth-msg error";
        return;
    }

    localStorage.setItem("loggedIn", "true");
    loginForm.reset();
    loginMsg.textContent = "";
    overlay.style.display = "none";
    updateUI();
});

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedIn");
    updateUI();
});

// forgotForm
forgotForm.addEventListener("submit", (e) => {
    e.preventDefault();
    forgotMsg.textContent = "password Resent link sent to your email.";
    forgotMsg.className = "auth-msg";
});

updateUI();