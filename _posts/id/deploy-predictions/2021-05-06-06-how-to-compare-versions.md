---
title: Bandingkan versi model sebelum deploy
nav: Bandingkan sebelum deploy
description: Ubah satu pengaturan, jalankan lagi, dan sandingkan dua versi. Lihat R², MAE, dan insight yang berubah sebelum memutuskan apa yang di-deploy.
lang: id
section: deploy-predictions
number: 6
slug: how-to-compare-versions
icon: git-compare-arrows
permalink: "/id/deploy-predictions/how-to-compare-versions/"
video: yS1hQtdjGr4
start: 1138.7
end: 1444.0
moments:
- at: 1138
  label: Fitur baru di story
- at: 1158
  label: Peringatan dan korelasi di pengaturan
- at: 1184
  label: Riwayat versi
- at: 1197
  label: Pilih algoritma atau biarkan alat memilih
- at: 1250
  label: 'Uji: model tanpa city'
- at: 1313
  label: Dua model berdampingan
- at: 1376
  label: Insight mana yang berubah
questions:
- q: Dua versi model memakai baris berbeda. Apa yang harus diingat saat membandingkannya?
  a: Metrik diukur pada data berbeda, jadi angka lebih baik bisa hanya berarti baris lebih mudah. Bandingkan kinerja tiap versi pada record yang benar-benar akan diberi skor.
- q: Bagaimana memutuskan bahwa model siap di-deploy?
  a: Kualitasnya cukup untuk keputusan yang didukungnya, alasan utamanya masuk akal bagi bisnis, dan beberapa perubahan terakhir tidak memberi kenaikan nyata.
---
Jangan deploy versi pertama. Coba beberapa perubahan dan bandingkan.

Pengaturan menampilkan peringatannya: outlier, prediktor sangat kuat, kemungkinan duplikat. Di sana Anda juga bisa memilih algoritma lain, atau membiarkan alat memilih yang terbaik. Tiap perubahan membuat versi baru, dan riwayat versi membawa Anda kembali ke yang lama.

Sebagai uji, keluarkan city, sesuai saran peringatan. R² turun ke sekitar 0,32, jadi model kehilangan banyak. City harus tetap.

Ada dua cara membandingkan:

- **Models.** Lihat R², MAE, dan metrik lain dua versi berdampingan. R² lebih tinggi dan MAE lebih rendah lebih baik.
- **Insights.** Lihat chart mana yang berubah. Ini berguna setelah perubahan kecil, seperti membuang baris tanpa promosi.

Saat mengubah kolom, Anda juga bisa menghitung ulang korelasi tanpa run penuh. Itu memberi gambaran awal yang cepat.

Letak tombol sudah berpindah sejak video, tetapi pekerjaannya sama: ubah, jalankan, bandingkan.
