const toggle = document.getElementById("themetoggle");
const body = document.body;

function updateThemeIcon() {
    if (!toggle) return;
    toggle.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
}

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
}
updateThemeIcon();

if (toggle) {
    toggle.addEventListener("click", () => {
        body.classList.toggle("dark");
        localStorage.setItem(
            "theme",
            body.classList.contains("dark") ? "dark" : "light"
        );
        updateThemeIcon();
    });
}

// Contact form
const contactForm = document.getElementById("contactform");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = contactForm.elements.name.value.trim();
        const email = contactForm.elements.email.value.trim();
        const message = contactForm.elements.message.value.trim();

        if (!name || !email || !message) {
            if (formStatus) {
                formStatus.textContent = "Please fill in all fields.";
                formStatus.style.color = "#dc2626";
            }
            return;
        }

        if (formStatus) {
            formStatus.textContent = `Thank you, ${name}! Your message has been received.`;
            formStatus.style.color = "#16a34a";
        }
        contactForm.reset();
    });
}

// Auth elements
const overlay = document.getElementById("authOverlay");
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const forgotForm = document.getElementById("forgotForm");
const registerMsg = document.getElementById("registerMsg");
const loginMsg = document.getElementById("loginMsg");
const forgotMsg = document.getElementById("forgotmsg");
const projectsGrid = document.querySelector(".project-grid");
const projectsHeading = document.getElementById("projectsHeading");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

function getSavedUser() {
    try {
        return JSON.parse(localStorage.getItem("user"));
    } catch {
        return null;
    }
}

function openModal(formId) {
    [registerForm, loginForm, forgotForm].forEach((form) => {
        if (form) form.classList.remove("active");
    });

    const targetForm = document.getElementById(formId);
    if (targetForm) targetForm.classList.add("active");

    if (overlay) {
        overlay.classList.add("active");
        overlay.style.display = "flex";
    }
}

function closeModal() {
    if (overlay) {
        overlay.classList.remove("active");
        overlay.style.display = "none";
    }
}

document.querySelectorAll("[data-switch]").forEach((link) => {
    link.addEventListener("click", () => {
        openModal(`${link.dataset.switch}Form`);
    });
});

// Password show or hide
document.querySelectorAll(".pass-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
        const input = btn.previousElementSibling;
        if (!input) return;

        const cursorPos = input.selectionStart;
        if (input.type === "password") {
            input.type = "text";
            btn.textContent = "🙈";
        } else {
            input.type = "password";
            btn.textContent = "👁";
        }

        input.focus();
        if (cursorPos !== null) {
            input.setSelectionRange(cursorPos, cursorPos);
        }
    });
});

// Register
if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const user = {
            name: document.getElementById("regName").value.trim(),
            email: document.getElementById("regEmail").value.trim().toLowerCase(),
            password: document.getElementById("regPassword").value.trim(),
        };

        if (!user.name || !user.email || !user.password) {
            registerMsg.textContent = "All fields are required.";
            registerMsg.className = "auth-msg error";
            return;
        }

        localStorage.setItem("user", JSON.stringify(user));
        registerMsg.textContent = "Registration successful! Redirecting to login...";
        registerMsg.className = "auth-msg success";
        registerForm.reset();
        setTimeout(() => openModal("loginForm"), 1200);
    });
}

function updateUI() {
    const loggedIn = localStorage.getItem("loggedIn") === "true";
    if (loginBtn) loginBtn.classList.toggle("hidden", loggedIn);
    if (logoutBtn) logoutBtn.classList.toggle("hidden", !loggedIn);
    if (projectsGrid) projectsGrid.classList.toggle("hidden", !loggedIn);
    if (projectsHeading) {
        projectsHeading.textContent = loggedIn
            ? "Projects"
            : "Register to Visit List of Projects";
    }
}

if (loginBtn) {
    loginBtn.addEventListener("click", () => openModal("loginForm"));
}

if (overlay) {
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal();
    });
}

// Login
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginpassword").value.trim();
        const user = getSavedUser();

        if (!user || user.email !== email || user.password !== password) {
            loginMsg.textContent = "Wrong email or password.";
            loginMsg.className = "auth-msg error";
            return;
        }

        localStorage.setItem("loggedIn", "true");
        loginForm.reset();
        loginMsg.textContent = "";
        closeModal();
        updateUI();
    });
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("loggedIn");
        updateUI();
    });
}

if (forgotForm) {
    forgotForm.addEventListener("submit", (e) => {
        e.preventDefault();
        forgotMsg.textContent = "Demo only: no reset email is sent.";
        forgotMsg.className = "auth-msg";
    });
}

updateUI();
