---
title: Mengapa outlier membuat R² tampak terlalu bagus
nav: R² dan outlier
description: R² membandingkan model Anda dengan sekadar menebak rata-rata. Segelintir nilai ekstrem membuat tebakan itu sangat buruk, sehingga skornya naik.
lang: id
section: stories
number: 16
slug: why-outliers-make-r2-look-good
icon: divide
permalink: "/id/stories/why-outliers-make-r2-look-good/"
video: N1Z7GYS16Ug
start: 1442.3
end: 1714.5
moments:
- at: 1442
  label: MAE dalam satu kalimat
- at: 1470
  label: Ide di balik R²
- at: 1499
  label: Tebak rata-rata, atau pakai model
- at: 1541
  label: Model sempurna memberi 1
- at: 1568
  label: Saat perbandingannya tidak adil
- at: 1647
  label: Outlier penyebab biasanya
questions:
- q: R² turun setelah membuang outlier, tetapi MAE juga turun. Versi mana lebih baik?
  a: Kemungkinan yang baru, karena error tipikalnya lebih kecil. R² lama tinggi sebagian karena nilai ekstrem membuat rata-rata jadi tebakan sangat buruk. Ingat bahwa kedua versi mencakup baris berbeda.
- q: Apa arti R² bernilai 0?
  a: Model tidak lebih baik daripada selalu memprediksi rata-rata data.
snippets:
- title: R² sebagai formula
  lang: text
  code: |
    R² = 1 - (squared error of the model / squared error of the average)

    Error of the model is 0         -> R² = 1
    Same error as the average       -> R² = 0
---
Andaikan Anda tidak punya model. Tebakan sederhana terbaik Anda untuk penjualan apa pun adalah rata-rata, 335. Anda akan sering salah, dan error itu bisa diukur. Model juga membuat error. R² membagi yang kedua dengan yang pertama lalu mengurangkan hasilnya dari 1.

Model dengan hampir tanpa error mendekati 1. Model yang sama buruknya dengan tebakan sederhana mendapat 0.

Sekarang tambahkan beberapa hari dengan 3.000 atau 5.000 barang. Tebakan rata-rata sangat buruk untuk baris itu, dan error dikuadratkan, jadi bobotnya besar. Angka pembaginya menjadi raksasa. Pecahannya mengecil, dan R² naik. Model Anda tidak membaik. Ia hanya punya lawan yang lebih lemah.

Jadi perlakukan R² sangat tinggi, seperti 0,95, sebagai peringatan. Lihat outlier dan periksa juga MAE.

Ini paling penting saat Anda memprediksi angka. Di model ya atau tidak Anda memakai metrik lain.
