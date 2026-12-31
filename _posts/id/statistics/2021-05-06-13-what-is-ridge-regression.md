---
title: Apa itu ridge regression? Contoh whack-a-mole
nav: Ridge regression
description: Ridge regression menekan koefisien sehingga sinyal lemah memudar. Lihat fungsi lambda, dan apa yang salah saat terlalu kecil atau terlalu besar.
lang: id
section: statistics
number: 13
slug: what-is-ridge-regression
icon: hammer
permalink: "/id/statistics/what-is-ridge-regression/"
video: o2_2j4X1KQI
start: 532.9
end: 646.2
moments:
- at: 532
  label: Tikus tanah kuat dan lemah
- at: 554
  label: 'Tanpa palu: regresi biasa'
- at: 568
  label: Pukul lebih keras, error turun
- at: 592
  label: 'Terlalu keras: underfitting'
- at: 623
  label: Cari lambda terbaik
questions:
- q: Apa itu lambda di ridge regression?
  a: Kekuatan penalti pada koefisien besar. Pada 0 Anda mendapat regresi biasa. Saat naik, koefisien menyusut mendekati nol.
- q: Apa beda ridge dengan lasso?
  a: Ridge mengecilkan koefisien tetapi biasanya mempertahankan setiap kolom. Lasso bisa membuat sebagian tepat nol, jadi ia juga memilih kolom.
links:
- title: 'Trailhead: buat sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Bayangkan permainan arkade memukul tikus tanah dengan palu. Tiap kolom di model adalah seekor tikus tanah. Yang kuat membawa sinyal nyata. Yang lemah hanya noise.

Regresi biasa tidak memakai palu, jadi setiap tikus berdiri, dan error uji di contoh adalah 235. Ridge regression memukul semuanya. Yang kuat tetap berdiri dan yang lemah turun.

Ukuran palunya disebut **lambda**.

- Lambda kecil saja sudah memangkas error banyak.
- Yang lebih besar menurunkan koefisien ke ukuran normal.
- Yang raksasa meratakan semuanya. Model lalu mengabaikan kolom Anda, yang disebut underfitting.

Nilai terbaik ada di suatu titik di tengah. Coba banyak nilai, plot error uji tiap nilai, dan ambil titik terendah. Di contoh ini 0,844.

Anda tidak mengatur lambda di Einstein Discovery. Ia dipilihkan. Sekarang Anda juga bisa memilih algoritma lain di pengaturan model, tetapi regresi tetap yang paling mudah dijelaskan ke pengguna.
