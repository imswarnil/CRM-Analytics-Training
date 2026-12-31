---
title: Berapa dataset dasar yang Anda butuhkan?
nav: Rencanakan dataset dasar
description: Buat satu dataset dasar untuk tiap subjek, seperti opportunity, case, atau akun. Lihat mengapa satu dataset untuk segalanya membuat record terlewat.
lang: id
section: datasets
number: 13
slug: how-many-datasets-do-you-need
icon: layers
permalink: "/id/datasets/how-many-datasets-do-you-need/"
video: y75FIZalPHU
start: 659.6
end: 868.2
moments:
- at: 659
  label: Satu dataset untuk tiap subjek
- at: 697
  label: Biarkan builder menunjukkan tingkatannya
- at: 740
  label: Contoh dengan empat objek
- at: 791
  label: Akun tanpa opportunity
- at: 833
  label: Tambahkan case sebagai subjek kelima
questions:
- q: Mengapa menyimpan dataset akun kalau dataset opportunity sudah punya field akun?
  a: Dataset opportunity hanya mengenal akun yang punya opportunity. Untuk menghitung semua akun atau mencari yang belum punya deal, Anda butuh satu baris per akun.
- q: Org Anda punya produk, opportunity, akun, pengguna, dan case. Berapa dataset dasar yang Anda rencanakan?
  a: Paling banyak lima, satu untuk tiap subjek yang ditanyakan orang. Masing-masing membawa field dari induknya. Buat hanya yang menjawab pertanyaan nyata.
---
Jangan mencoba memasukkan seluruh org ke satu dataset. Buat satu dataset dasar untuk tiap subjek, dan beri masing-masing field induk yang bisa dijangkaunya.

Dengan produk, opportunity, akun, dan pengguna, hasilnya bisa seperti ini:

- **Produk**, dengan field opportunity, akun, dan pengguna
- **Opportunity**, dengan field akun dan pengguna
- **Akun**, sendiri atau dengan pemiliknya
- **Pengguna**

Case menjadi yang kelima, dengan field akun dan pemilik.

Mengapa akun dipisahkan padahal dataset opportunity sudah memuatnya? Karena dataset itu hanya berisi akun dengan minimal satu opportunity. Saat ada yang meminta semua pelanggan, termasuk yang belum pernah membeli, dataset itu tidak bisa menjawab.

Kalau Anda belum paham model datanya, pakai dataset builder sebagai peta. Relasi yang ditawarkannya adalah induk. Kalau objek yang Anda cari tidak ditawarkan, Anda memulai terlalu tinggi.

Di tahap ini, jangan pikirkan dulu cara menggabungkan subjek. Putuskan nanti apakah itu dikerjakan di recipe atau di dashboard.
