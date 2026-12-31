---
title: Mengapa data latih layak punya jadwal sendiri
nav: Pisahkan data latih
description: Data latih berubah lambat, jadi jangan membangunnya ulang dengan job harian. Buat di dataflow terpisah dan periksa baris, rata-rata, dan keseimbangan.
lang: id
section: deploy-predictions
number: 4
slug: why-training-data-needs-its-own-schedule
icon: calendar-clock
permalink: "/id/deploy-predictions/why-training-data-needs-its-own-schedule/"
video: yS1hQtdjGr4
start: 580.2
end: 931.5
moments:
- at: 580
  label: Buat app untuk pekerjaan ini
- at: 607
  label: Baca objek Daily Sales
- at: 632
  label: Job terpisah, sebulan sekali
- at: 711
  label: Beberapa objek di proyek nyata
- at: 777
  label: Periksa baris dan rata-rata
- at: 839
  label: Kota bagus, mail-in lemah
- at: 878
  label: Saat ya dan tidak tidak seimbang
questions:
- q: Mengapa memisahkan job data latih dari job harian?
  a: Ia membaca banyak riwayat yang hampir tidak berubah, jadi run harian memboroskan waktu dan kapasitas. Job terpisah bisa berjalan bulanan dan tidak menunda dashboard.
- q: Bagaimana cepat memeriksa apakah dataset churn seimbang?
  a: Kelompokkan baris per field churn di lens dan hitung. Kalau 95% ada di satu grup, rencanakan untuk itu, dan jangan nilai model hanya dari akurasi.
---
Dashboard Anda butuh data segar setiap hari. Model tidak. Kalau Anda melatih pada sejuta record lama, satu hari lagi hampir tidak mengubah apa pun.

Jadi dataset untuk pelatihan punya dataflow sendiri, dengan jadwal sendiri. Sebulan sekali cukup di contoh ini. Dataflow-nya sangat kecil: baca objek Daily Sales, pilih field, daftarkan dataset di sebuah app. Yang nyata akan menggabungkan beberapa objek, seperti opportunity, akun, dan produk. Untuk proyek baru Anda bisa melakukan hal sama di recipe.

Lalu buka dataset dan periksa:

- **Baris:** sekitar 30.000.
- **Jumlah rata-rata:** 335.
- **Perbedaan:** Boston dan San Francisco menjual lebih banyak. Kupon menjual baik tetapi jarang. Mail-in umum dan menjual sedikit.

Untuk outcome ya atau tidak, hitung juga kedua jawaban. Dengan 95.000 pelanggan yang bertahan dan 5.000 yang pergi, datanya tidak seimbang. Model melihat sedikit contoh dari grup yang paling Anda pedulikan. Lens menunjukkannya dalam hitungan detik.
