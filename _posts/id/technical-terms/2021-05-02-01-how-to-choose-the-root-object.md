---
title: Pilih objek utama (root object) sebuah dataset
nav: Objek utama
description: Objek utama menentukan arti satu baris di dataset CRM Analytics. Mulai dari objek paling rinci lalu lookup ke induknya.
lang: id
section: technical-terms
number: 1
slug: how-to-choose-the-root-object
icon: git-branch
permalink: "/id/technical-terms/how-to-choose-the-root-object/"
video: gIba679YfL0
start: 33.3
end: 137.8
moments:
- at: 33
  label: Dataset ini tentang apa?
- at: 57
  label: Bawa field lookup
- at: 98
  label: Objek utama menentukan grain
- at: 124
  label: Saat objek tidak ditemukan
questions:
- q: Apa arti grain sebuah dataset?
  a: Apa yang diwakili satu baris, misalnya satu opportunity atau satu baris produk. Objek utama menentukannya, dan setiap hitungan serta jumlah bergantung padanya.
- q: Anda memulai dataset dari Account dan tidak bisa menambahkan Opportunity. Apa yang salah?
  a: Anda memulai terlalu tinggi. Relasi diikuti dari anak ke induk, jadi mulai dari Opportunity dan bawa field akun.
---
Sebelum membuat dataset, lengkapi satu kalimat: "Satu baris di dataset ini adalah satu ...". Kata di ujungnya adalah objek utama Anda.

Kalau pertanyaan bisnisnya tentang opportunity, objek utamanya Opportunity. Kalau tentang apa yang terjual, objek utamanya produk opportunity. Dari objek utama Anda lookup ke induk dan menambahkan field-nya, seperti nama akun, industri, dan pemilik.

Ini memberi Anda **grain**, tingkat detailnya. Sulit diubah belakangan, karena setiap chart yang dibangun di atas dataset bergantung padanya.

Tanda yang berguna: Anda mulai dari Account dan tidak menemukan Opportunity di daftar. Daftar itu hanya menampilkan induk dari objek yang dipilih. Anda mulai terlalu tinggi, jadi kembali dan mulai dari objek yang lebih bawah.

Tambahkan field lookup yang Anda perkirakan akan dibutuhkan sekarang. Field bisa ditambahkan nanti di recipe atau dataflow, tetapi pembuat dashboard tidak selalu punya akses ke sana.
