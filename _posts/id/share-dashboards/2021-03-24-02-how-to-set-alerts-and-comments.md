---
title: Alert dan komentar widget
description: Atur notifikasi yang mengirim email saat angka melewati batas, dan beri anotasi pada widget untuk mendiskusikannya dengan rekan di Chatter.
lang: id
section: share-dashboards
number: 2
slug: how-to-set-alerts-and-comments
nav: Alert dan komentar
icon: bell
permalink: "/id/share-dashboards/how-to-set-alerts-and-comments/"
video: O3VOuWrCsIY
start: 114.7
end: 329.0
moments:
- at: 114
  label: Satu dashboard, banyak pengguna
- at: 133
  label: Atur notifikasi pada widget
- at: 187
  label: Batas dan filter yang disimpannya
- at: 246
  label: Atur alert untuk manajer, dan di seluler
- at: 263
  label: Anotasi widget di Chatter
questions:
- q: Berapa notifikasi yang bisa dimiliki satu pengguna CRM Analytics?
  a: Sepuluh sekaligus. Masing-masing menjalankan query sesuai jadwalnya, jadi minta orang hanya menyimpan yang benar-benar mereka tindak lanjuti.
- q: Dua pengguna memasang alert pada angka yang sama tetapi hasilnya berbeda. Mengapa?
  a: Notifikasi menyimpan filter yang aktif saat dibuat. Yang satu mungkin memantau seluruh perusahaan dan yang lain hanya satu negara bagian, dan row-level security juga bisa berbeda.
- q: Bisakah notifikasi dipasang pada widget dashboard apa pun?
  a: Pada sebagian besar, tetapi tidak pada timeline atau values table. Pakai widget angka atau chart yang menampilkan measure itu.
links:
- title: 'Trailhead: personalisasi analitik Anda'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_exploration_dashboard_navigation/wave_personalize_your_analytics
---
Notifikasi memeriksa angka untuk Anda, jadi tidak ada yang perlu membuka dashboard setiap hari.

1. Dalam mode lihat, buka menu pada angka atau chart dan pilih **Set Notification**.
2. Masukkan kondisinya, misalnya jumlah amount lebih besar dari 76 juta.
3. Pilih seberapa sering diperiksa, dan apakah Anda ingin email hanya pertama kali.
4. Simpan. Untuk uji coba, pakai batas yang sangat rendah supaya emailnya datang.

Alert mengingat filter yang sedang aktif. Filter ke Oregon dulu dan yang Anda pantau adalah Oregon, bukan seluruh perusahaan. Karena itu tiap pengguna memasang miliknya sendiri. Tiap orang bisa punya sepuluh.

Pada 2021 Anda harus login sebagai manajer untuk membuatkan alert baginya. Sekarang Anda bisa menambahkan penerima yang punya akses ke dashboard.

**Annotate**, di menu yang sama, untuk diskusi. Tulis komentar, sebut orang atau grup, dan lampirkan tangkapan layar. Komentar itu juga muncul di Chatter. Cara ini juga cocok untuk umpan balik saat dashboard sedang dibangun.
