---
title: Muat kode pos sebagai dimension untuk peta
nav: Kode pos sebagai dimension
description: Unggah CSV untuk peta kustom dan ubah kode pos dari measure menjadi dimension. Tanpa perubahan itu peta tidak bisa dikelompokkan per kode pos.
lang: id
section: custom-maps
number: 2
slug: how-to-load-zip-codes
icon: hash
permalink: "/id/custom-maps/how-to-load-zip-codes/"
video: vE_KkxSHG7I
start: 135.4
end: 262.4
moments:
- at: 135
  label: File yang Anda butuhkan
- at: 152
  label: Buat dataset dari file CSV
- at: 207
  label: Kode pos masuk sebagai measure
- at: 219
  label: Ubah menjadi dimension
- at: 244
  label: Ikuti unggahan di monitor
questions:
- q: Mengapa kode pos harus dimension, bukan measure?
  a: Anda mengelompokkan per kode pos dan tidak pernah menjumlahkannya. Sebagai teks, nol di awal juga tetap ada, sedangkan angka akan menghilangkannya.
- q: Setelah unggah CSV, field yang ingin Anda kelompokkan tidak ada di daftar group. Mengapa?
  a: Kemungkinan terbaca sebagai measure karena hanya berisi digit. Ubah tipe field menjadi dimension saat unggah dan muat ulang filenya.
---
Peta butuh dua hal: bentuk dan data. Bagian ini menyiapkan datanya.

1. Di Analytics Studio pilih **Create**, lalu **Dataset**, lalu **CSV File**.
2. Pilih filenya, di sini daftar kode pos Los Angeles dengan beberapa angka seperti upah, dan lanjut ke langkah berikutnya.
3. Beri nama dataset.
4. Di pratinjau field, klik kolom kode pos. Kolom ini terbaca sebagai measure, karena isinya hanya digit.
5. Ubah **Field Type** menjadi **Dimension**.
6. Unggah file dan ikuti job-nya di monitor Data Manager.

Langkah 5 sering terlewat. Measure adalah sesuatu yang Anda jumlahkan. Jumlah dua kode pos tidak ada artinya, dan measure tidak bisa menjadi group yang menghubungkan baris dengan bentuk di peta.

Aturan yang sama berlaku untuk nomor toko, nomor akun, dan nomor telepon. Kalau tidak akan pernah dipakai untuk menghitung, jadikan dimension.
