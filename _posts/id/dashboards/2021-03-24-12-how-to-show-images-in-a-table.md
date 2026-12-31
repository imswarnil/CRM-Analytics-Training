---
title: Tampilkan gambar di widget tabel
nav: Tabel dengan foto
description: Tambahkan values table, masukkan field berisi URL gambar, dan tampilkan sebagai foto. Cocok untuk foto pemilik atau produk, plus tips nama kolom.
lang: id
section: dashboards
number: 12
slug: how-to-show-images-in-a-table
icon: image
permalink: "/id/dashboards/how-to-show-images-in-a-table/"
video: 947dd51bXE4
start: 374.3
end: 564.1
moments:
- at: 374
  label: Tambahkan values table
- at: 413
  label: Kolom default dan satu tambahan
- at: 454
  label: Paskan tabel dengan widget
- at: 479
  label: Tampilkan data sebagai gambar
- at: 518
  label: Ganti nama kolom foto
- at: 531
  label: Edit field dataset di lens
questions:
- q: Bagaimana menampilkan gambar produk di tabel dashboard?
  a: Masukkan field berisi URL gambar ke dataset, tambahkan ke values table, dan atur kolom itu untuk menampilkan datanya sebagai gambar.
- q: Anda ingin mengubah label field untuk seluruh dataset tetapi dashboard hanya mengizinkan menyalin API name. Mengapa?
  a: Editor query di dashboard tidak mengedit field dataset. Buka dataset di lens dan pakai panel Fields di sana, dengan izin mengedit dataset.
---
Values table menampilkan record satu per satu, jadi orang bisa memeriksa apa yang ada di balik chart.

1. Buat query bernama "Details" dan ganti menjadi values table. Awalnya berisi kolom default yang diatur untuk dataset.
2. Tambahkan field berisi foto pemilik. Isinya alamat web, bukan gambar.
3. Tekan Done, lalu seret widget tabel ke kanvas dan jatuhkan query ke situ.
4. Di properti, atur spacing supaya data pas dengan widget, dan pilih tema gelap.
5. Buka pengaturan kolom, pilih field foto, dan pilih untuk menampilkan datanya sebagai gambar.
6. Ganti nama kolom dari sesuatu seperti `OwnerId.SmallPhotoUrl` menjadi "Photo".

Cara ini juga berlaku untuk gambar produk.

Editor query terlihat seperti lens, tetapi bukan. Di lens, panel Fields memungkinkan Anda mengubah label dan format untuk dataset. Di dashboard, tempat yang sama hanya mengizinkan menyalin API name.
