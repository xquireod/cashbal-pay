
const ALLOWED_USER = "tolman";
const ALLOWED_PASS = "CashBal@2025";

function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;
  const error = document.getElementById("errorMsg");

  if(user === ALLOWED_USER && pass === ALLOWED_PASS) {
    document.getElementById("loginCard").style.display = "none";
    document.getElementById("dashboardCard").style.display = "block";
    error.textContent = "";
  } else {
    error.textContent = "Incorrect credentials. Please try again.";
  }
}

function logout() {
  document.getElementById("dashboardCard").style.display = "none";
  document.getElementById("loginCard").style.display = "block";
  document.getElementById("successMsg").textContent = "";
}

function simulateConfirm() {
  document.getElementById("successMsg").textContent =
    "Confirmation simulated successfully (Demo Mode).";
}
