---
title: 'Piecewise regression: cara model mengikuti kurva'
nav: Piecewise regression
description: Data bisnis jarang berupa garis lurus. Lihat cara memotong kolom menjadi sepuluh grup untuk mengikuti kurva, dan mengapa tiap story tetap perlu ditinjau.
lang: id
section: statistics
number: 16
slug: what-is-piecewise-regression
icon: spline
permalink: "/id/statistics/what-is-piecewise-regression/"
video: o2_2j4X1KQI
start: 1020.4
end: 1238.5
moments:
- at: 1020
  label: Tidak semuanya garis
- at: 1051
  label: Lihat dekat dan tampak datar
- at: 1078
  label: Suhu dan pemakaian listrik
- at: 1118
  label: Satu garis melewatkan kurva
- at: 1130
  label: Dua bagian, lalu sepuluh grup
- at: 1186
  label: Mengapa story harus ditinjau
questions:
- q: Bagaimana model linear bisa menggambarkan kurva?
  a: Potong input menjadi rentang dan biarkan tiap rentang punya efek sendiri. Banyak anak tangga atau garis pendek bersama mengikuti kurva dengan dekat.
- q: Mengapa seseorang harus meninjau model dengan metrik bagus?
  a: Model mungkin mempelajari sesuatu yang tidak Anda maksudkan, seperti kolom yang diisi setelah hasil. Metrik tidak menunjukkannya, tetapi orang yang paham prosesnya akan menyadari.
---
Model linear terdengar terlalu sederhana untuk dunia nyata. Triknya bekerja sepotong-sepotong. Berdirilah di lapangan dan tanah tampak datar. Potong kurva menjadi bagian pendek dan tiap bagian hampir lurus.

Contohnya pemakaian listrik terhadap suhu di sebuah rumah di Chicago. RMSE adalah error tipikal, jadi lebih rendah lebih baik:

- selalu menebak rata-rata: 8,8
- satu garis lurus: 7,45
- dua bagian, dipotong di 50 derajat, saat AC mulai menyala: 5,37
- sepuluh grup, cara Einstein Discovery: 5,40

Versi dua bagian butuh orang yang mengenal rumahnya. Sepuluh grup mendekatinya tanpa pengetahuan sama sekali.

Lalu mengapa membaca story sendiri? Alat paham matematika, dan Anda paham bisnis. Kalau sebuah insight tampak aneh, ada tiga opsi: tambah data yang menjelaskannya, buang kolom penyebabnya, atau terima bahwa dugaan Anda salah. Periksa, ubah, dan jalankan lagi sebelum mendasarkan keputusan padanya.
