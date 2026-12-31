---
title: 'Peringatan outlier: perlukah membuang nilai ekstrem?'
nav: Tangani peringatan outlier
description: Kebanyakan toko menjual sampai 500 barang per hari, beberapa baris menunjukkan 5.000. Lihat letak peringatan outlier dan cara memutuskan nilai maksimum.
lang: id
section: stories
number: 11
slug: should-you-remove-outliers
icon: locate
permalink: "/id/stories/should-you-remove-outliers/"
video: N1Z7GYS16Ug
start: 311.4
end: 492.6
moments:
- at: 311
  label: Di mana peringatannya
- at: 357
  label: Lihat sebaran nilai
- at: 387
  label: Fokus ke hari normal
- at: 399
  label: Tanyakan bisnis dulu
- at: 431
  label: Bandingkan model sesudahnya
- at: 471
  label: Cara angka dikelompokkan
questions:
- q: Dari mana outlier di data penjualan berasal?
  a: Dari salah ketik, dari peristiwa khusus seperti obral penutupan, atau dari segelintir pelanggan sangat besar. Error bisa dibuang, tetapi pelanggan besar mungkin butuh model sendiri.
- q: Apa yang hilang saat Anda memfilter outlier dari data latih?
  a: Model tidak belajar dari kasus seperti itu, jadi prediksinya untuk kasus itu tidak bisa diandalkan. Tuliskan batasnya dan beri tahu pengguna record mana yang menjadi sasaran model.
---
Buka pengaturan model untuk melihat peringatannya. Untuk jumlah harian ada peringatan outlier, dan chart nilai menjelaskannya. Kebanyakan baris antara 0 dan 500. Beberapa menunjukkan 3.000, 4.000, bahkan 5.000.

Model harus mempelajari apa yang terjadi di hari normal. Segelintir nilai raksasa bisa menariknya ke arah salah. Alatnya menyarankan maksimum sekitar 2.400.

Jangan langsung terima angkanya:

1. Cari beberapa baris ekstrem dan tunjukkan ke bisnis. Apakah itu kesalahan, toko tutup, peristiwa khusus?
2. Sepakati maksimum dan atur di filter untuk kolom itu.
3. Jalankan model lagi dan bandingkan kualitasnya dengan versi sebelumnya.

Pertahankan perubahan hanya kalau kedua jawaban baik: bisnis setuju, dan model membaik.

Di layar yang sama Anda bisa mengubah cara angka dibagi ke grup. Default-nya cukup untuk awal.
