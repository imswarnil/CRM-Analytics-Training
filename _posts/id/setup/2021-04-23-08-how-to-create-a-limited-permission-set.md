---
title: "Membuat permission set analitik terbatas"
description: "Buat permission set untuk memakai, membuat, dan mengunduh dashboard tanpa menyentuh dataflow atau koneksi, lalu berikan kepada pengguna."
lang: id
section: setup
number: 8
slug: how-to-create-a-limited-permission-set
nav: "Permission set terbatas"
icon: user-plus
permalink: /id/setup/how-to-create-a-limited-permission-set/
video: "0UrasqsdHXU"
start: 518
end: 639
moments:
  - at: 518
    label: "Buat permission set baru"
  - at: 551
    label: "Pilih izin sistem"
  - at: 596
    label: "Berikan kepada pengguna"
questions:
  - q: "Izin apa yang diperlukan pembuat dashboard?"
    a: "Use Analytics, membuat dan mengedit dashboard, serta membuat app. Tambahkan izin mengedit recipe dan dataflow hanya jika mereka juga menyiapkan data."
  - q: "Mengapa membuat permission set sendiri, bukan memakai yang standar?"
    a: "Permission set standar bisa memberi terlalu banyak atau terlalu sedikit. Buatan sendiri hanya memberi yang diperlukan suatu peran dan mudah ditinjau."
---
Salesforce menyediakan set admin bawaan dan set pengguna bawaan. Yang satu sering terlalu banyak dan yang lain terlalu sedikit, jadi Anda membuat sendiri yang di tengah-tengah.

1. Di Setup, cari Permission Sets dan pilih New.
2. Beri nama yang menjelaskan apa yang diizinkan, misalnya "Limited CRM Analytics access".
3. Buka **System Permissions** dan pilih Edit.
4. Centang yang diperlukan peran itu. Di contoh ini: memakai analitik, membuat app, membuat dashboard, dan mengunduh.
5. Jangan centang yang tidak diperlukan, di sini mengedit dataflow dan menambah koneksi.
6. Simpan, lalu berikan set itu kepada pengguna.

Para pengguna itu tetap memerlukan permission set license. Kalau mereka sudah ada di Salesforce, cukup tambahkan lisensi dan set ini di Setup.

Uji set ini sebelum dibagikan. Login sebagai pengguna uji dan coba kedua daftar: yang seharusnya bisa dan yang seharusnya diblokir. Admin yang menguji dengan akunnya sendiri melihat semuanya berfungsi dan tidak belajar apa-apa.
