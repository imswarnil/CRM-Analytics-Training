---
title: Hubungkan sumber data (Connect Data Sources)
description: Hubungkan dua dataset lewat field bersama, misalnya industri, supaya klik di satu chart juga memfilter yang lain. Butuh satu koneksi untuk tiap field.
lang: id
section: connect-datasets
number: 2
slug: how-to-create-a-connection
nav: Buat koneksi
icon: cable
permalink: "/id/connect-datasets/how-to-create-a-connection/"
video: ohWr_sTvH3c
start: 230.7
end: 364.9
moments:
- at: 230
  label: Buka Connect Data Sources
- at: 249
  label: Pasangkan industri dengan industri
- at: 279
  label: Uji koneksinya
- at: 300
  label: Tiap field butuh koneksi sendiri
- at: 338
  label: Mengapa field bersama penting
questions:
- q: Bagaimana membuat klik memfilter chart dari dataset lain tanpa kode?
  a: Dalam mode edit, buka Connect Data Sources dan buat koneksi antara field yang sepadan di kedua dataset. Setelah itu pilihan pada field tersebut memfilter keduanya.
- q: Anda menghubungkan dua dataset lewat industri, tetapi klik pada nama opportunity tidak berefek. Mengapa?
  a: Koneksi hanya mencakup field yang Anda pilih. Buat koneksi kedua yang memasangkan nama opportunity di kedua dataset.
- q: Koneksi sudah ada, tetapi chart kedua kosong setelah diklik. Apa yang mungkin salah?
  a: Nilainya tidak persis cocok, misalnya beda ejaan atau label, atau tidak ada data yang sesuai. Bandingkan nilai field itu di kedua dataset.
---
**Connect Data Sources** memberi tahu dashboard bahwa sebuah field di satu dataset artinya sama dengan field di dataset lain.

1. Dalam mode edit, buka menu dashboard dan pilih **Connect Data Sources**.
2. Buat koneksi baru dan namai sesuai field-nya, misalnya Industry.
3. Pilih dataset pertama dan field industrinya.
4. Pilih dataset kedua dan field industrinya. Urutannya tidak penting, dan Anda bisa menambah dataset lagi.
5. Simpan, tutup, dan uji dalam mode lihat.

Klik Energy dan chart produk sekarang ikut berubah.

Lalu klik nama opportunity, dan chart produk diam. Tiap field butuh koneksinya sendiri. Kembali dan buat satu untuk nama opportunity, lalu lakukan hal yang sama untuk setiap field lain yang diklik pengguna.

Ini berhasil karena dataset produk sudah memuat field akun dan opportunity. Kalau sebuah field tidak ada di satu sisi, tidak ada yang bisa dihubungkan, dan Anda harus menambahkannya dulu di recipe.
