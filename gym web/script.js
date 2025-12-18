// User dummy
const user = {
  username: "admin",
  password: "12345"
};

// LOGIN
function login() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;

  if (u === user.username && p === user.password) {
    localStorage.setItem("login", "true");
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("error").innerText = "Username atau password salah!";
  }
}

// CEK LOGIN
function checkLogin() {
  if (localStorage.getItem("login") !== "true") {
    window.location.href = "login.html";
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("login");
  window.location.href = "login.html";
}
