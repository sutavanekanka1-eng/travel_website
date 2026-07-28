let savedUser = {
  email: "admin@travel.com",
  password: "123456"
};

const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");

function openLogin() {
  loginModal.style.display = "flex";
}

function openRegister() {
  registerModal.style.display = "flex";
}

function switchToRegister() {
  loginModal.style.display = "none";
  openRegister();
}

function switchToLogin() {
  registerModal.style.display = "none";
  openLogin();
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const error = document.getElementById("loginError");

  if (email === savedUser.email && password === savedUser.password) {
    alert("Login successful!");
    loginModal.style.display = "none";
    error.style.display = "none";
  } else {
    error.style.display = "block";
  }
}

function register() {
  savedUser.email = document.getElementById("regEmail").value;
  savedUser.password = document.getElementById("regPassword").value;

  document.getElementById("registerSuccess").style.display = "block";
}

window.onclick = function (e) {
  if (e.target === loginModal) loginModal.style.display = "none";
  if (e.target === registerModal) registerModal.style.display = "none";
};
