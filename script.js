// DATA KERANJANG
let keranjang = [];

// TAMBAH KE KERANJANG
function tambahKeranjang(nama, harga) {
  const ada = keranjang.find(item => item.nama === nama);
  if (ada) {
    ada.qty += 1;
  } else {
    keranjang.push({ nama, harga, qty: 1 });
  }
  updateJumlah();
  alert('✅ ' + nama + ' ditambahkan ke keranjang!');
}

// UPDATE ANGKA KERANJANG DI NAVBAR
function updateJumlah() {
  const total = keranjang.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('jumlah-keranjang').textContent = total;
}

// BUKA MODAL KERANJANG
function bukaKeranjang() {
  const isi = document.getElementById('isi-keranjang');
  const totalEl = document.getElementById('total-harga');

  if (keranjang.length === 0) {
    isi.innerHTML = '<p class="kosong">Keranjang masih kosong 🛒</p>';
    totalEl.textContent = 'Rp 0';
  } else {
    let html = '';
    let total = 0;
    keranjang.forEach((item, index) => {
      total += item.harga * item.qty;
      html += `
        <div class="item-keranjang">
          <span>${item.nama} x${item.qty}</span>
          <span>Rp ${(item.harga * item.qty).toLocaleString('id-ID')}</span>
          <button onclick="hapusItem(${index})">Hapus</button>
        </div>
      `;
    });
    isi.innerHTML = html;
    totalEl.textContent = 'Rp ' + total.toLocaleString('id-ID');
  }

  document.getElementById('overlay').classList.add('aktif');
  document.getElementById('modal-keranjang').classList.add('aktif');
}

// HAPUS ITEM DARI KERANJANG
function hapusItem(index) {
  keranjang.splice(index, 1);
  updateJumlah();
  bukaKeranjang();
}

// BUKA HALAMAN BAYAR
function bukaBayar() {
  if (keranjang.length === 0) {
    alert('Keranjang masih kosong!');
    return;
  }
  const total = keranjang.reduce((sum, item) => sum + item.harga * item.qty, 0);
  document.getElementById('total-bayar').textContent = 'Rp ' + total.toLocaleString('id-ID');

  document.getElementById('modal-keranjang').classList.remove('aktif');
  document.getElementById('modal-bayar').classList.add('aktif');
}

// KEMBALI KE KERANJANG
function kembaliKeranjang() {
  document.getElementById('modal-bayar').classList.remove('aktif');
  bukaKeranjang();
}

// PILIH METODE BAYAR
function pilihMetode(metode) {
  const total = keranjang.reduce((sum, item) => sum + item.harga * item.qty, 0);
  document.getElementById('pesan-sukses').textContent =
    'Pembayaran sebesar Rp ' + total.toLocaleString('id-ID') + ' via ' + metode + ' berhasil diterima. Terima kasih!';

  document.getElementById('modal-bayar').classList.remove('aktif');
  document.getElementById('modal-sukses').classList.add('aktif');
}

// SELESAI — KOSONGKAN KERANJANG
function selesai() {
  keranjang = [];
  updateJumlah();
  tutupSemua();
}

// TUTUP SEMUA MODAL
function tutupSemua() {
  document.getElementById('overlay').classList.remove('aktif');
  document.getElementById('modal-keranjang').classList.remove('aktif');
  document.getElementById('modal-bayar').classList.remove('aktif');
  document.getElementById('modal-sukses').classList.remove('aktif');
}

// FORM KONTAK
document.getElementById('myForm').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('sukses').style.display = 'block';
  this.reset();
  setTimeout(() => {
    document.getElementById('sukses').style.display = 'none';
  }, 3000);
});