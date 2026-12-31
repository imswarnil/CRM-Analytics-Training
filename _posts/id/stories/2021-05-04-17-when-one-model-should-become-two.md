---
title: 'Residual chart: saat satu model harus jadi dua'
nav: Satu model atau dua?
description: Plot nilai nyata terhadap prediksi. Titik dekat diagonal itu baik. Kalau nilai besar menyebar, dua model di bawah satu prediksi mungkin lebih baik.
lang: id
section: stories
number: 17
slug: when-one-model-should-become-two
icon: chart-scatter
permalink: "/id/stories/when-one-model-should-become-two/"
video: N1Z7GYS16Ug
start: 1714.3
end: 1852.2
moments:
- at: 1714
  label: Residual chart yang berguna
- at: 1731
  label: Titik dekat diagonal
- at: 1752
  label: Nilai besar menyebar
- at: 1781
  label: Satu model di bawah 1.000, satu di atas
- at: 1795
  label: Keduanya di bawah prediksi yang sama
questions:
- q: Apa artinya saat titik di chart nyata vs prediksi membuka seperti kipas?
  a: Error membesar seiring ukuran nilai. Bisa diterima kalau errornya tetap sama dalam persen. Kalau tidak, pecah datanya atau tambahkan kolom yang menjelaskan kasus besar.
- q: Field apa yang bisa dipakai untuk memecah prediksi menjadi segment?
  a: Field yang nilainya diketahui saat record diberi skor, seperti wilayah, lini produk, atau record type. Field yang baru diisi di akhir tidak bisa mengarahkan record baru ke model yang benar.
---
Taruh nilai nyata di satu sumbu dan prediksi di sumbu lain. Kalau modelnya sempurna, semua titik ada di garis diagonal. Dalam praktik Anda ingin awan sempit di sekitarnya.

Di contoh, titik untuk penjualan kecil tetap berdekatan. Untuk penjualan besar mereka menyebar lebar. Jadi satu model harus menggambarkan dua situasi berbeda, dan hanya baik di salah satunya.

Jawaban yang mungkin adalah memecah data:

1. Latih satu model pada penjualan lebih kecil, misalnya di bawah 1.000 barang.
2. Latih satu lagi pada yang lebih besar.
3. Deploy keduanya di bawah prediksi yang sama, masing-masing dengan filternya.

Salesforce lalu memilih model yang tepat untuk tiap record, dan pengguna tidak menyadari apa pun.

Hati-hati dengan filternya. Video memecah berdasarkan jumlah harian supaya idenya sederhana, tetapi untuk penjualan yang direncanakan Anda belum tahu angka itu. Di proyek nyata pakai sesuatu yang diketahui sebelumnya, seperti ukuran atau tipe toko.
