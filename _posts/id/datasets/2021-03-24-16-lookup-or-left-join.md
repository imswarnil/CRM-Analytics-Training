---
title: 'Lookup atau left join: pilih yang mana?'
nav: Lookup atau left join
description: Lookup tidak pernah menambah baris, left join bisa. Pelajari kapan hasilnya sama dan apa yang terjadi saat sisi kiri dan kanan ditukar.
lang: id
section: datasets
number: 16
slug: lookup-or-left-join
icon: git-compare
permalink: "/id/datasets/lookup-or-left-join/"
video: y75FIZalPHU
start: 1370.5
end: 1628.9
moments:
- at: 1370
  label: Lookup dari opportunity ke case
- at: 1402
  label: Case kedua hilang
- at: 1468
  label: Kapan left join memberi hasil sama
- at: 1542
  label: Tukar kedua sisi
- at: 1608
  label: Kenali kiri dan kanan Anda
questions:
- q: Apa perbedaan lookup dan left join di recipe?
  a: Keduanya mempertahankan semua baris dari kiri. Lookup menambah paling banyak satu kecocokan per baris, jadi jumlah baris tetap. Left join mengembalikan semua kecocokan dan bisa mengulang baris.
- q: Kapan lookup dan left join memberi hasil yang sama?
  a: Saat key-nya unik di sisi kanan. Misalnya, tiap opportunity punya satu akun, jadi keduanya mengembalikan satu baris per opportunity.
- q: Bagaimana memeriksa bahwa join tidak mengulang baris?
  a: Bandingkan jumlah baris sebelum dan sesudahnya, atau bandingkan jumlah baris dengan jumlah unik ID di dataset baru.
---
Lookup dan left join sama-sama mempertahankan setiap baris di kiri. Bedanya muncul saat sisi kanan punya lebih dari satu kecocokan.

**Lookup** dari opportunity ke case mengembalikan empat baris untuk empat opportunity. Masing-masing mendapat paling banyak satu case. Case kedua di akun itu ditinggalkan, dan Anda jangan mengandalkan case tertentu yang terpilih. Jumlah amount Anda benar, tetapi case-nya tidak lengkap.

**Left join** mengembalikan semua case dan mengulang opportunity untuk menampungnya.

Kalau sisi kanan punya satu kecocokan untuk tiap key, keduanya sama. Opportunity ke akun seperti itu. Balikkan, akun di kiri, dan left join mengulang setiap akun yang punya beberapa opportunity. Menghitung akun sekarang memberi angka terlalu banyak.

Untuk menambahkan field induk, pilih lookup. Kalau key induk ternyata tidak seunik yang Anda kira, lookup tetap melindungi jumlah baris, sedangkan left join tidak.

Sebelum join apa pun, sebutkan apa arti satu baris di masing-masing sisi.
