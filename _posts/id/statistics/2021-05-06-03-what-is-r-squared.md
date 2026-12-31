---
title: Apa itu R squared? Penjelasan sederhana
nav: R² dijelaskan
description: R² memberi tahu seberapa banyak error prediksi mengecil saat Anda memakai sebuah kolom. Lihat dengan lima titik, error kuadrat, dan formula sederhana.
lang: id
section: statistics
number: 3
slug: what-is-r-squared
icon: square-sigma
permalink: "/id/statistics/what-is-r-squared/"
video: HqbInfF2-18
start: 371.5
end: 537.4
moments:
- at: 371
  label: City menjelaskan 35,3%
- at: 395
  label: Lima titik di chart
- at: 408
  label: Tebak dengan rata-rata
- at: 439
  label: Mengapa error dikuadratkan
- at: 491
  label: Tebak lagi dengan x
- at: 519
  label: Error 40% lebih kecil adalah R²
questions:
- q: Bagaimana menjelaskan R² ke pengguna bisnis?
  a: Kalau Anda selalu menebak rata-rata, Anda membuat sejumlah error. R² adalah porsi error itu, diukur dalam kuadrat, yang hilang saat memakai model.
- q: Mengapa error dikuadratkan sebelum dijumlahkan?
  a: Error di atas dan di bawah rata-rata saling meniadakan, jadi jumlah biasanya nol. Kuadrat selalu positif, dan memberi bobot lebih pada meleset besar.
snippets:
- title: Perhitungan dari contoh
  lang: text
  code: |
    R2 = 1 - (squared error with the model / squared error with the average)
    R2 = 1 - (7.93 / 13.24)
    R2 = 0.40
links:
- title: 'Trailhead: evaluasi sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Chart pertama memberi city nilai 35,3%. Angka itu adalah R²-nya.

Ini idenya dengan lima titik. Pertama, abaikan x dan tebak rata-rata y untuk setiap titik. Sebagian tebakan terlalu tinggi dan sebagian terlalu rendah. Kalau error dijumlahkan mereka saling meniadakan, jadi dikuadratkan dulu. Totalnya 13,24.

Sekarang tarik garis yang memakai x. Kuadratnya mengecil dan totalnya 7,93. Itu sekitar 60% dari total pertama, jadi 40% error hilang. R² adalah 0,40.

Jadi R² membandingkan dua tebakan: yang tidak tahu apa-apa, dan yang memakai kolom. Pada 0 kolomnya tidak membantu. Pada 1 tidak ada error tersisa.

Einstein Discovery menghitung ini untuk tiap kolom dan menampilkan yang terkuat dulu. Itu sebabnya city membuka story.

Satu hal untuk diingat: R² mengukur seberapa banyak kolom membantu prediksi. Ia tidak menyatakan kolom itu penyebabnya.
