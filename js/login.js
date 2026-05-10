(function () {
  var loginForm = document.getElementById("loginForm");
  var message = document.getElementById("message");

  function setMessage(text, statusClass) {
    message.textContent = text;
    message.classList.remove("error", "success");
    if (statusClass) {
      message.classList.add(statusClass);
    }
  }

  function toggleModal(modalId, active) {
    var modal = document.getElementById(modalId);
    if (!modal) {
      return;
    }
    modal.classList.toggle("active", active);
    modal.setAttribute("aria-hidden", active ? "false" : "true");
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      toggleModal(btn.getAttribute("data-open-modal"), true);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.closest(".modal").classList.remove("active");
    });
  });

  document.querySelectorAll(".modal").forEach(function (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        modal.classList.remove("active");
      }
    });
  });

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("email").value.trim().toLowerCase();
    var password = document.getElementById("password").value.trim();

    if (!email || !password) {
      setMessage("Email dan password wajib diisi.", "error");
      return;
    }

    var user = dataPengguna.find(function (item) {
      return item.email.toLowerCase() === email && item.password === password;
    });

    if (!user) {
      alert("email/password yang anda masukkan salah");
      setMessage("Login gagal. Periksa kembali data anda.", "error");
      return;
    }

    saveUserSession({
      id: user.id,
      nama: user.nama,
      email: user.email,
      role: user.role,
      lokasi: user.lokasi
    });

    setMessage("Login berhasil. Mengalihkan ke dashboard...", "success");
    window.location.href = "dashboard.html";
  });
})();
