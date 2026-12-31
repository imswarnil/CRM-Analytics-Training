---
title: Satu filter tanggal untuk dua dataset
description: Widget tanggal hanya memfilter datasetnya sendiri. Hubungkan field tanggal kedua dataset dan periksa bahwa angkanya berubah saat pengguna memilih kuartal.
lang: id
section: connect-datasets
number: 3
slug: how-to-share-one-date-filter
nav: Hubungkan filter tanggal
icon: calendar-range
permalink: "/id/connect-datasets/how-to-share-one-date-filter/"
video: ohWr_sTvH3c
start: 365.1
end: 522.0
moments:
- at: 365
  label: Tentukan dataset yang memimpin
- at: 392
  label: Tambahkan widget close date
- at: 438
  label: Dataset kedua mengabaikan tanggal
- at: 466
  label: Hubungkan kedua field tanggal
- at: 486
  label: Uji dengan kuartal berjalan
questions:
- q: Mengapa filter tanggal perlu diuji di setiap chart?
  a: Chart dari dataset yang tidak terhubung tetap menampilkan angka lama tanpa peringatan. Pengguna lalu membandingkan satu kuartal dengan sepanjang waktu tanpa sadar.
- q: Dua dataset punya field tanggal berbeda, seperti close date dan created date. Apakah perlu dihubungkan?
  a: Hanya kalau bisnis sepakat keduanya berarti sama untuk dashboard ini. Secara teknis bisa, tetapi chart lalu menghitung peristiwa berbeda dalam periode yang sama.
---
Mulai dengan menentukan dataset mana yang memimpin. Dashboard ini tentang opportunity, dan chart produk hanya menambah detail. Jadi filter dibuat pada dataset opportunity dan diteruskan ke produk.

1. Seret widget tanggal. Pilih dataset opportunity, bukan produk, dan field close date.
2. Dalam mode lihat, pilih sebuah periode dan perhatikan angka di chart produk. Di contoh, angkanya tetap 353, jadi tanggal tidak sampai ke sana.
3. Kembali ke mode edit dan buka **Connect Data Sources**.
4. Buat koneksi untuk close date: field tanggal dataset pertama, lalu field tanggal dataset kedua.
5. Simpan dan uji dengan kuartal berjalan. Angkanya turun menjadi 51.

Tanggal paling sering menimbulkan masalah, karena kesalahannya sulit terlihat. Chart produk masih tampak wajar, tetapi menampilkan semua tahun di samping opportunity satu kuartal. Catat satu angka sebelum memfilter, lalu periksa bahwa angka itu berubah.
