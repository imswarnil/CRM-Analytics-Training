---
title: Chart prediksi vs nilai nyata di lens
nav: Chart prediksi vs nyata
description: 'Jelajahi dataset berskor: daftar item teratas untuk satu kota, lalu buat scatter plot dengan satu titik per record untuk melihat di mana model salah.'
lang: id
section: deploy-predictions
number: 16
slug: how-to-chart-predicted-and-actual
icon: chart-scatter
permalink: "/id/deploy-predictions/how-to-chart-predicted-and-actual/"
video: rrJG90wzjqw
start: 569.3
end: 841.4
moments:
- at: 569
  label: Apa yang bisa dilakukan dengan skor
- at: 638
  label: 'Dua rata-rata: nyata dan prediksi'
- at: 671
  label: Item teratas di Boston
- at: 740
  label: Kelompokkan per record
- at: 780
  label: Ganti ke scatter plot
- at: 824
  label: Di mana titik menyebar
questions:
- q: Bagaimana membuat chart nyata vs prediksi di CRM Analytics?
  a: Buka dataset berskor di lens, tambahkan rata-rata nilai nyata dan nilai prediksi, kelompokkan per ID atau nama record, dan pilih scatter plot.
- q: Mengapa di chart ini dikelompokkan per record, bukan per kota?
  a: Rata-rata kota menyembunyikan error, karena nilai yang terlalu tinggi dan terlalu rendah saling meniadakan. Satu titik per record menampilkannya.
---
Dataset berskor punya dua angka untuk tiap record, jumlah nyata dan prediksi. Buka di lens.

**Daftar untuk perencanaan.** Filter ke Boston, kelompokkan per item, dan urutkan berdasarkan rata-rata jumlah prediksi. Anda melihat apa yang seharusnya paling laku. Demo hanya punya record lama. Dengan record rencana untuk Agustus di data, daftar ini membantu manajer memesan stok yang tepat.

**Chart untuk pemeriksaan.**

1. Tambahkan rata-rata jumlah nyata dan jumlah prediksi.
2. Kelompokkan per nama record, jadi tiap record satu titik.
3. Ganti ke scatter plot. Matikan legend dan perkecil titiknya.

Prediksi bagus ada dekat diagonal, tempat kedua angka sama. Di sini titik menyebar di beberapa tempat, kebanyakan untuk jumlah besar. Beberapa penjualan sangat besar punya prediksi hanya sekitar 500.

Halaman model punya chart serupa, tetapi Anda bisa memfilter versi buatan sendiri per kota atau bulan untuk menemukan titik lemah.
