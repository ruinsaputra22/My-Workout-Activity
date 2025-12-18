// USER DUMMY
const user = {
  username: "admin",
  password: "12345"
};

// LOGIN
function login() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (u === user.username && p === user.password) {
    localStorage.setItem("isLogin", "true");
    window.location.href = "dashboard.html";
  } else {
    error.innerText = "Username atau password salah!";
  }
}

// CEK LOGIN (PROTEKSI DASHBOARD)
function checkLogin() {
  if (localStorage.getItem("isLogin") !== "true") {
    window.location.href = "index.html";
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("isLogin");
  window.location.href = "index.html";
}
