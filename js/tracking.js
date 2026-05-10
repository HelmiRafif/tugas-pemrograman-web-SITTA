(function () {
  var user = requireAuth();
  if (!user) {
    return;
  }

  document.getElementById("userInfo").textContent = user.nama + " | " + user.role;
  attachLogout("logoutBtn");

  var trackingForm = document.getElementById("trackingForm");
  var trackingResult = document.getElementById("trackingResult");

  function getProgress(status) {
    if (status === "Dikirim") {
      return { value: 45, color: "var(--warn)" };
    }
    if (status === "Dalam Perjalanan") {
      return { value: 70, color: "#2a6f97" };
    }
    if (status === "Selesai Antar") {
      return { value: 100, color: "var(--ok)" };
    }
    return { value: 25, color: "#8d99ae" };
  }

  trackingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var nomor = document.getElementById("nomorDO").value.trim();
    if (!nomor) {
      alert("Nomor Delivery Order wajib diisi.");
      return;
    }

    var data = dataTracking[nomor];
    if (!data) {
      trackingResult.innerHTML = '<p class="message error">Nomor DO tidak ditemukan.</p>';
      return;
    }

    var progress = getProgress(data.status);
    var listPerjalanan = data.perjalanan
      .map(function (item) {
        return (
          "<li>" +
          '<span class="time">' +
          item.waktu +
          "</span>" +
          item.keterangan +
          "</li>"
        );
      })
      .join("");

    trackingResult.innerHTML =
      '<div class="card">' +
      "<h3>Hasil Pencarian</h3>" +
      "<p><strong>Nomor DO:</strong> " + nomor + "</p>" +
      "<p><strong>Nama Mahasiswa:</strong> " + data.nama + "</p>" +
      "<p><strong>Status Pengiriman:</strong> " + data.status + "</p>" +
      '<div class="progress"><span style="width:' +
      progress.value +
      "%; background:" +
      progress.color +
      '"></span></div>' +
      '<p class="muted" style="margin-top: 0.45rem">Progress: ' +
      progress.value +
      "%</p>" +
      '<div class="grid-2" style="margin-top: 0.5rem">' +
      "<p><strong>Ekspedisi:</strong> " +
      data.ekspedisi +
      "</p>" +
      "<p><strong>Tanggal Kirim:</strong> " +
      data.tanggalKirim +
      "</p>" +
      "<p><strong>Jenis Paket:</strong> " +
      data.paket +
      "</p>" +
      "<p><strong>Total Pembayaran:</strong> " +
      data.total +
      "</p>" +
      "</div>" +
      "<h3>Riwayat Perjalanan</h3>" +
      '<ul class="timeline">' +
      listPerjalanan +
      "</ul>" +
      "</div>";
  });
})();
