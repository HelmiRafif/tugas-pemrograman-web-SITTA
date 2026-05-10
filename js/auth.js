function saveUserSession(user) {
  localStorage.setItem("sittaUser", JSON.stringify(user));
}

function getUserSession() {
  try {
    return JSON.parse(localStorage.getItem("sittaUser") || "null");
  } catch (error) {
    return null;
  }
}

function clearUserSession() {
  localStorage.removeItem("sittaUser");
}

function requireAuth() {
  var user = getUserSession();
  if (!user) {
    window.location.href = "login.html";
    return null;
  }
  return user;
}

function attachLogout(buttonId) {
  var button = document.getElementById(buttonId);
  if (!button) {
    return;
  }

  button.addEventListener("click", function () {
    clearUserSession();
    window.location.href = "login.html";
  });
}
