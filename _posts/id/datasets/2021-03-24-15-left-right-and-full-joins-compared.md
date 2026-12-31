---
title: Perbandingan left, right, dan full outer join
nav: Left, right, full join
description: Lihat record mana yang bertahan dan mana yang berulang pada left, right, dan full outer join, dengan empat opportunity dan tiga case yang sama.
lang: id
section: datasets
number: 15
slug: left-right-and-full-joins-compared
icon: blend
permalink: "/id/datasets/left-right-and-full-joins-compared/"
video: y75FIZalPHU
start: 1202.3
end: 1370.1
moments:
- at: 1202
  label: Left join mempertahankan sisi kiri
- at: 1248
  label: Kecocokan tetap berulang
- at: 1278
  label: Right join dari sisi lain
- at: 1310
  label: Full outer join menyimpan semua
- at: 1351
  label: Pekerjaan tambahan di chart
questions:
- q: Apa perbedaan left join dan full outer join?
  a: Left join mempertahankan semua baris dari kiri dan hanya yang cocok dari kanan. Full outer join juga mempertahankan baris di kanan yang tidak punya pasangan.
- q: Bisakah left join mengembalikan baris lebih banyak dari tabel kirinya?
  a: Bisa. Kalau satu key di kiri cocok dengan beberapa baris di kanan, baris kiri diulang sekali untuk tiap kecocokan.
links:
- title: 'Ateko: panduan pemula tentang join di CRM Analytics'
  url: https://cloudkettle.com/?p=17023
---
Ketiga tipe join ini berbeda dalam hal record tanpa pasangan mana yang dipertahankan. Contohnya sama seperti sebelumnya: empat opportunity, tiga case, dan hanya akun 1 yang ada di kedua sisi.

- **Left join**: keempat opportunity bertahan. Dua di akun 1 muncul dua kali karena punya dua case, jadi Anda mendapat enam baris. Dua yang tanpa case punya field case kosong.
- **Right join**: ketiga case bertahan. Hasilnya lima baris: empat pasangan dan satu case tanpa opportunity.
- **Full outer join**: tidak ada yang hilang. Anda mendapat tujuh baris: empat pasangan, dua opportunity tanpa case, dan satu case tanpa opportunity.

Right join sama dengan left join yang kedua input-nya ditukar. Banyak tim hanya memakai left join, karena lebih mudah dibaca.

"Mempertahankan semua record" tidak berarti "mempertahankan tiap record sekali". Di semua versi, pasangan pada akun 1 berulang, jadi penjumlahan amount biasa terlalu besar. Pembuat chart harus tahu itu.
