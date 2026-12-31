---
title: Apa itu overfitting? Cara melihatnya di model
nav: Overfitting
description: 'Model yang mengenai setiap titik latih bisa gagal pada data baru. Pelajari dua tanda overfitting: error uji besar dan koefisien yang terlalu besar.'
lang: id
section: statistics
number: 12
slug: what-is-overfitting
icon: brain
permalink: "/id/statistics/what-is-overfitting/"
video: o2_2j4X1KQI
start: 389.5
end: 533.1
moments:
- at: 389
  label: Sepuluh titik untuk belajar
- at: 406
  label: Pecah menjadi latih dan uji
- at: 421
  label: Garis yang mengenai setiap titik
- at: 459
  label: Error nol, lalu 235
- at: 473
  label: Koefisien yang terlalu besar
questions:
- q: Bagaimana Anda menyadari bahwa model overfit?
  a: Ia sangat bagus pada data latih dan jelas lebih buruk pada data yang belum dilihatnya. Koefisien sangat besar yang saling meniadakan adalah tanda lain.
- q: Bagaimana mengurangi overfitting?
  a: Pakai lebih banyak baris, buang kolom lemah, pakai model lebih sederhana, atau tambahkan penalti untuk koefisien besar. Periksa tiap perubahan pada data yang belum dilihat model.
links:
- title: 'Einstein Discovery: seberapa bagus model saya?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Ambil sepuluh titik dengan tren jelas. Pakai lima untuk membangun model dan simpan lima untuk mengujinya.

Kalau model diberi cukup kebebasan, ia menggambar kurva melalui setiap titik latih. Error latihnya nol, yang terlihat hebat. Pada lima titik lain error kuadratnya 235. Kurva itu menghafal titik persisnya dan melewatkan trennya. Itulah overfitting.

Ada dua tanda:

1. **Celah besar antara error latih dan uji.** Selalu nilai model pada data yang tidak dipelajarinya.
2. **Koefisien sangat besar.** Hasil di sini berkisar antara sekitar -7,5 dan +5, tetapi koefisiennya dari -39 sampai +19. Model menambah angka besar lalu mengambilnya lagi untuk mengenai tiap titik.

Tanda kedua berguna. Kalau koefisien besar datang bersama overfitting, Anda bisa menghukum model karena membuatnya besar. Itu ide di balik ridge regression.

Pemeriksaan cepat di pekerjaan harian: kalau model tampak hampir sempurna, curiga dulu dan senang kemudian.
