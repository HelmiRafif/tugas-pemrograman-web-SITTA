(function () {
  var user = requireAuth();
  if (!user) {
    return;
  }

  var greetingText = document.getElementById("greetingText");
  var userInfo = document.getElementById("userInfo");

  function getGreetingByHour(hour) {
    if (hour >= 5 && hour <= 10) {
      return "Selamat pagi";
    }
    if (hour >= 11 && hour <= 14) {
      return "Selamat siang";
    }
    if (hour >= 15 && hour <= 18) {
      return "Selamat sore";
    }
    return "Selamat malam";
  }

  var now = new Date();
  var greeting = getGreetingByHour(now.getHours());
  greetingText.textContent = greeting + ", semoga aktivitas anda lancar hari ini.";
  userInfo.textContent = user.nama + " | " + user.role + " | " + user.lokasi;

  document.getElementById("historyBtn").addEventListener("click", function () {
    alert("Menu Histori Transaksi masih simulasi untuk tugas front-end.");
  });

  attachLogout("logoutBtn");
})();
