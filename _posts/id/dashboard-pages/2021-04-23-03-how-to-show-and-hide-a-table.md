---
title: Tampilkan dan sembunyikan tabel dengan halaman dashboard
nav: Tampil/sembunyi tabel
description: Hubungkan dua halaman dashboard dengan tombol Show Details dan Hide Details, supaya tabel seolah membuka dan menutup. Lalu uji kedua tombol di pratinjau.
lang: id
section: dashboard-pages
number: 3
slug: how-to-show-and-hide-a-table
icon: eye
permalink: "/id/dashboard-pages/how-to-show-and-hide-a-table/"
video: eBN3EyA-wN8
start: 224.1
end: 336.6
moments:
- at: 224
  label: Sediakan ruang untuk tombol kedua
- at: 245
  label: Tautkan Details kembali ke Summary
- at: 258
  label: Uji kedua tombol di pratinjau
- at: 300
  label: Buat gambar bisa diklik
questions:
- q: Bagaimana menampilkan atau menyembunyikan widget di dashboard tanpa menulis kode?
  a: Buat dua halaman yang sama kecuali widget itu, dan hubungkan dengan widget link yang menuju halaman dalam layout.
- q: Bagaimana membuat gambar di dashboard membuka halaman lain?
  a: Jadikan gambar itu latar container dan taruh widget link transparan di atasnya. Pengguna mengklik link tetapi yang terlihat gambarnya.
links:
- title: 'Salesforce Developers: contoh dashboard JSON'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-wave-designer.html
---
Kedua halaman sudah ada. Yang belum ada adalah jalan di antaranya.

Tombol "Show Details" di **Summary** sudah menuju **Details**. Sekarang buat jalan kembalinya.

1. Buka **Details**. Pertahankan tabelnya dan turunkan widget untuk memberi ruang tombol.
2. Tambahkan widget link dengan teks "Hide Details".
3. Pilih **Page in Layout** sebagai tujuan, lalu pilih **Summary**.
4. Pratinjau dashboard dan tekan kedua tombol.

Taruh kedua tombol persis di tempat yang sama. Mata akan melihat satu tombol yang berganti teks, dan tabel seolah membuka dan menutup.

Kalau sebuah tombol tidak melakukan apa pun, periksa tujuannya dulu. Widget link baru belum punya halaman, dan itu mudah terlupa di halaman kedua.

Ide yang sama berlaku untuk gambar. Beri container gambar latar, letakkan link transparan di atasnya, dan klik pada gambar membawa pengguna ke tempat yang Anda mau.
