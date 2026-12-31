---
title: '"What is the difference": bandingkan dua grup'
nav: Bandingkan dua grup
description: Bandingkan November dengan Desember, atau grup uji dengan grup kontrol, dan lihat bagian selisih mana yang tersisa setelah faktor lain dikeluarkan.
lang: id
section: statistics
number: 11
slug: how-to-compare-two-groups
icon: scale
permalink: "/id/statistics/how-to-compare-two-groups/"
video: o2_2j4X1KQI
start: 279.9
end: 389.7
moments:
- at: 279
  label: Desember lebih rendah daripada November
- at: 292
  label: Minta selisihnya
- at: 308
  label: Kupon dan display menjelaskan sebagian
- at: 337
  label: Pakai untuk A/B test
- at: 351
  label: Regresi di balik chart
questions:
- q: Mengapa tidak membandingkan rata-rata biasa grup uji dan grup kontrol?
  a: Kalau kedua grup berbeda dalam hal lain, seperti wilayah atau produk, selisih biasa mencampur perbedaan itu dengan efek uji. Regresi memisahkannya, tetapi hanya untuk kolom yang Anda punya.
- q: Apa beda "why it happened" dan "what is the difference"?
  a: Yang pertama membandingkan satu grup dengan rata-rata keseluruhan. Yang kedua membandingkan dua grup pilihan Anda satu sama lain.
---
November bulan terbaik dan Desember lebih rendah. Untuk melihat mengapa, minta selisih antara kedua bulan.

Anda mendapat waterfall lain. Kali ini mulai dari satu bulan dan berakhir di bulan lain. Dua bar menonjol: kupon dan promosi display bekerja kurang baik di Desember. Ada juga bar -67 unit untuk bulan itu sendiri. Jadi bahkan dengan promosi sama, Desember akan menjual lebih sedikit.

Tampilan ini juga berguna untuk A/B test. Ambil satu grup yang melihat penawaran baru dan satu yang tidak, lalu bandingkan. Bar untuk grup itu sendiri adalah efek penawaran, setelah kolom lain diperhitungkan. Kalau satu grup punya lebih banyak pelanggan dari kota kuat, bagian itu masuk ke barnya sendiri.

Ia hanya bisa mengoreksi kolom yang ada di data. Pembagian acak yang baik tetap awal terbaik.

Di balik chart ini ada model regresi. Bukan yang sederhana dari sekolah, tetapi versi yang bisa menangani banyak kolom dan pasangan kolom.
