(function () {
  var user = requireAuth();
  if (!user) {
    return;
  }

  document.getElementById("userInfo").textContent = user.nama + " | " + user.role;
  attachLogout("logoutBtn");

  var form = document.getElementById("addStockForm");
  var formMessage = document.getElementById("formMessage");
  var stokBody = document.getElementById("stokBody");
  var summary = document.getElementById("summary");

  var stokList = dataBahanAjar.map(function (item) {
    return Object.assign({}, item);
  });

  function renderTable() {
    stokBody.innerHTML = stokList
      .map(function (item) {
        return (
          "<tr>" +
          "<td>" + item.kodeLokasi + "</td>" +
          "<td>" + item.kodeBarang + "</td>" +
          "<td>" + item.namaBarang + "</td>" +
          "<td>" + item.jenisBarang + "</td>" +
          "<td>" + item.edisi + "</td>" +
          "<td>" + item.stok + "</td>" +
          "</tr>"
        );
      })
      .join("");

    var totalStok = stokList.reduce(function (sum, item) {
      return sum + Number(item.stok || 0);
    }, 0);

    summary.textContent = "Total Item: " + stokList.length + " | Total Stok: " + totalStok;
  }

  function setMessage(text, className) {
    formMessage.textContent = text;
    formMessage.classList.remove("error", "success");
    if (className) {
      formMessage.classList.add(className);
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var newItem = {
      kodeLokasi: document.getElementById("kodeLokasi").value.trim(),
      kodeBarang: document.getElementById("kodeBarang").value.trim(),
      namaBarang: document.getElementById("namaBarang").value.trim(),
      jenisBarang: document.getElementById("jenisBarang").value.trim(),
      edisi: document.getElementById("edisi").value.trim(),
      stok: Number(document.getElementById("stok").value),
      cover: document.getElementById("cover").value.trim() || "img/default.jpg"
    };

    if (
      !newItem.kodeLokasi ||
      !newItem.kodeBarang ||
      !newItem.namaBarang ||
      !newItem.jenisBarang ||
      !newItem.edisi ||
      Number.isNaN(newItem.stok)
    ) {
      setMessage("Semua field wajib diisi dengan benar.", "error");
      return;
    }

    var isDuplicate = stokList.some(function (item) {
      return item.kodeBarang.toLowerCase() === newItem.kodeBarang.toLowerCase();
    });

    if (isDuplicate) {
      setMessage("Kode barang sudah ada. Gunakan kode lain.", "error");
      return;
    }

    stokList.push(newItem);
    renderTable();
    form.reset();
    setMessage("Baris stok baru berhasil ditambahkan.", "success");
  });

  renderTable();
})();
