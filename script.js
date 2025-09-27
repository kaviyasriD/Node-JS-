const form = document.getElementById("authForm");
const formTitle = document.getElementById("formTitle");
const switchText = document.getElementById("switchText");
const submitBtn = document.getElementById("submitBtn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

let isLogin = true;

// Toggle Login ↔ Signup
function toggleForm() {
  isLogin = !isLogin;
  formTitle.textContent = isLogin ? "Login" : "Sign Up";
  submitBtn.textContent = isLogin ? "Login" : "Sign Up";
  switchText.innerHTML = isLogin
    ? `Don’t have an account? <a onclick="toggleForm()">Sign Up</a>`
    : `Already have an account? <a onclick="toggleForm()">Login</a>`;
}

// Handle Submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;

  if (!emailInput.value.includes("@")) {
    emailError.style.display = "block";
    valid = false;
  } else {
    emailError.style.display = "none";
  }

  if (passwordInput.value.length < 6) {
    passwordError.style.display = "block";
    valid = false;
  } else {
    passwordError.style.display = "none";
  }

  if (valid) {
    if (isLogin) {
      window.location.href = "dashboard.html"; // go to dashboard
    } else {
      window.location.href = "welcome.html"; // go to welcome page
    }
  }
});
