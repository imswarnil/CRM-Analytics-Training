---
title: Bawa nomor dan jumlah case ke akun
nav: Case di akun
description: Tambahkan penghitung bernilai 1 ke tiap case, lalu pakai Lookup Multiple Values. Tiap akun tetap satu baris dan mendapat daftar case serta totalnya.
lang: id
section: recipes
number: 19
slug: how-to-bring-cases-to-accounts
icon: list-tree
permalink: "/id/recipes/how-to-bring-cases-to-accounts/"
video: r3jIhCy0wcw
start: 556.4
end: 803.6
moments:
- at: 556
  label: Case di tingkat akun
- at: 586
  label: Mengapa join mengulang akun
- at: 640
  label: Tambahkan penghitung ke tiap case
- at: 682
  label: Hubungkan case ke akun
- at: 711
  label: Pilih Lookup Multiple Values
- at: 725
  label: Buang field yang tidak perlu
questions:
- q: Di mana Anda mengatur lookup multinilai di recipe?
  a: Di node Join. Pilih tipe Lookup lalu pilih Lookup Multiple Values.
- q: Anda hanya butuh jumlah case per akun. Apakah lookup multinilai cara terbaik?
  a: Tidak. Agregasikan case per akun dan lookup hitungannya, lebih ringan. Pakai multinilai kalau daftarnya juga diperlukan, misalnya untuk memfilter akun berdasarkan nomor case.
snippets:
- title: 'Case Counter (tipe output: angka)'
  lang: text
  code: '1

    '
---
Anda ingin satu baris per akun dan, di baris itu, case-nya. Join memberi dua baris untuk akun dengan dua case. Lookup tunggal tetap satu baris tetapi membawa satu case. Lookup dengan beberapa nilai mempertahankan baris dan membawa keduanya.

1. Muat akun dan case.
2. Pada case, tambahkan formula yang mengembalikan 1 untuk setiap baris. Namai "Case Counter". Tipenya angka satu digit.
3. Buang setiap field case yang tidak perlu. Simpan ID akun, nomor case, dan penghitung.
4. Join case ke akun, dengan akun di kiri. Pilih **Lookup** dan cocokkan pada ID akun.
5. Pilih **Lookup Multiple Values** dan atur prefiks "Cases".
6. Tambahkan node output, lalu simpan dan jalankan.

Penghitung itu ada karena lookup ini menjumlahkan angka. Lima case bernilai 1 menghasilkan 5.

Langkah 3 sering dilewati. Lookup ini berat, dan tiap field tambahan membuatnya makin lambat.
