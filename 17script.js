const formTitle = document.getElementById("form-title");
const nameField = document.getElementById("name-field");
const toggleText = document.getElementById("toggle-text");
const authForm = document.getElementById("auth-form");

let isLogin = true;

function toggleForm() {
    if (isLogin) {
        formTitle.textContent = "Register";
        nameField.style.display = "block";
        toggleText.innerHTML =
            `Already have an account? <span id="toggle-link">Login</span>`;
        isLogin = false;
    } else {
        formTitle.textContent = "Login";
        nameField.style.display = "none";
        toggleText.innerHTML =
            `Don't have an account? <span id="toggle-link">Register</span>`;
        isLogin = true;
    }

    // Reattach event properly
    document.getElementById("toggle-link")
        .addEventListener("click", toggleForm);
}

// First attach event
document.getElementById("toggle-link")
    .addEventListener("click", toggleForm);


// Form Submit
authForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please fill all required fields!");
        return;
    }

    if (isLogin) {
        alert("Login Successful!");
    } else {
        const name = document.getElementById("name").value;
        if (name === "") {
            alert("Please enter your name!");
            return;
        }
        alert("Registration Successful!");
    }

    authForm.reset();
});