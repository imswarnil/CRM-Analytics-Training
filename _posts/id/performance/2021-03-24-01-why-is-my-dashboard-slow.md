---
title: Mengapa dashboard saya lambat?
description: Terlalu banyak query, binding, dan filter list membuat dashboard lambat. Pelajari apa yang berjalan saat dibuka dan lima perubahan agar lebih cepat.
lang: id
section: performance
number: 1
slug: why-is-my-dashboard-slow
nav: Mengapa dashboard lambat
icon: gauge
permalink: "/id/performance/why-is-my-dashboard-slow/"
video: 7GnANeEAS60
start: 29.5
end: 168.2
moments:
- at: 29
  label: Apa yang berjalan saat dashboard dibuka
- at: 67
  label: Jaringan, komputer, dan browser
- at: 104
  label: Pakai lebih sedikit query
- at: 122
  label: Bagi dashboard menjadi halaman
- at: 136
  label: Filter list dengan nilai awal
- at: 155
  label: Global filter sebelum binding
questions:
- q: Dashboard butuh 20 detik untuk terbuka. Apa yang Anda ubah dulu?
  a: 'Cari query paling lambat, lalu kurangi yang berjalan sekaligus: gabungkan query yang hanya beda measure, pindahkan chart ke halaman lain, dan ganti binding dengan faceting atau connected data sources.'
- q: Mengapa halaman membuat dashboard lebih cepat?
  a: Hanya query untuk halaman di layar yang harus berjalan. Yang lain menunggu sampai pengguna membuka halamannya.
- q: Mengapa binding bisa memperlambat dashboard?
  a: Binding butuh hasil query lain lebih dulu, jadi query saling menunggu dan tidak berjalan berbarengan.
snippets:
- title: Satu query untuk tiga widget angka
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate sum('Amount') as 'Total_Amount', avg('Amount') as 'Avg_Amount', count() as 'Deals';
links:
- title: 'Trailhead: teknik dashboard lanjutan'
  url: https://trailhead.salesforce.com/content/learn/modules/advanced-dashboard-techniques
---
Saat dashboard dibuka, banyak hal terjadi sekaligus. Setiap chart, angka, dan list punya query. Binding menunggu hasil query lain. Step Apex memanggil kode dan menunggu jawabannya. Jaringan lambat atau komputer lama menambah beban.

Perubahan berikut biasanya paling membantu:

1. **Bagi query.** Kalau Anda menampilkan total amount, rata-rata amount, dan jumlah deal, pakai satu query dengan tiga measure dan biarkan tiga widget membacanya.
2. **Pakai halaman.** Hanya halaman di layar yang butuh query-nya.
3. **Batasi filter list.** Tiap list butuh query sendiri. List dengan nilai awal membuat yang lain menunggu nilai itu.
4. **Utamakan global filter.** Ia memangkas data sebelum pekerjaan lain mulai.
5. **Hindari binding kalau bisa.** Faceting bekerja di dalam satu dataset, dan connected data sources bekerja antara dua.

Jangan menilai kecepatan hanya di laptop Anda. Minta orang yang memakai dashboard membukanya di komputer dan jaringan mereka.
