---
title: Nyalakan action untuk sebuah dataset
description: Action membuat pengguna bisa membuka atau memperbarui record Salesforce dari dashboard. Atur sekali di dataset, lalu semua lens dan dashboard bisa memakainya.
lang: id
section: dashboard-actions
number: 1
slug: how-to-turn-on-actions
nav: Nyalakan action
icon: mouse-pointer-click
permalink: "/id/dashboard-actions/how-to-turn-on-actions/"
video: vr5qqwdUbac
start: 4.6
end: 169.6
moments:
- at: 4
  label: Apa yang diberikan action ke pengguna
- at: 44
  label: Field mana yang butuh menu
- at: 87
  label: Cari dataset di balik dashboard
- at: 114
  label: Apa yang ada di halaman dataset
- at: 138
  label: Buka Configure Actions
questions:
- q: Di mana Anda mengatur action, di dashboard atau di dataset?
  a: Di dataset, untuk field tertentu. Setiap lens dan dashboard yang menampilkan field itu dari dataset tersebut akan punya menunya.
- q: Apa yang perlu Anda ketahui sebelum membuat action?
  a: Field mana yang akan diklik pengguna, objek Salesforce mana yang harus dibuka, dan field mana di dataset yang menyimpan ID record itu.
---
Dashboard menunjukkan masalah, dan pengguna ingin membereskannya. Tanpa action, mereka menyalin nama akun, membuka Salesforce, lalu mencari. Dengan action, menu kecil di sebelah nama langsung membuka record-nya.

Anda mengaturnya di **dataset**, bukan di dashboard. Lakukan sekali dan menunya muncul di setiap lens dan dashboard yang menampilkan field itu dari dataset tersebut.

Tentukan dulu field mana yang memerlukannya. Tanyakan ke pengguna, atau lihat tabel yang paling sering mereka pakai. Biasanya nama akun dan nama opportunity.

1. Periksa dataset mana yang dipakai dashboard.
2. Di Analytics Studio, cari dataset itu, buka menunya, dan pilih **Edit**.
3. Halaman itu menampilkan API name, asal data, tempat data dipakai, dan keamanannya.
4. Tekan **Configure Actions**.

Kalau dashboard memakai dua dataset, masing-masing perlu diatur sendiri. Jadikan ini langkah terakhir setiap kali membuat dataset, setelah Anda mengatur label dan format field.
