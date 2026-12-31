---
title: 'CRISP-DM: enam langkah proyek prediksi'
nav: Metode CRISP-DM
description: CRISP-DM membagi proyek prediksi menjadi enam langkah, dari pemahaman bisnis sampai deployment. Lihat apa yang dikerjakan di Einstein Discovery di tiap langkah.
lang: id
section: einstein-discovery
number: 8
slug: what-is-crisp-dm
icon: refresh-cw
permalink: "/id/einstein-discovery/what-is-crisp-dm/"
video: 8j8znCSR_SU
start: 134.6
end: 399.6
moments:
- at: 134
  label: Mulai dari bisnis
- at: 196
  label: Metode CRISP-DM
- at: 247
  label: Pahami dan siapkan data
- at: 277
  label: Bangun beberapa model
- at: 302
  label: Evaluasi sebelum deploy
- at: 338
  label: Uji diam-diam dengan sedikit pengguna
questions:
- q: Apa enam langkah CRISP-DM?
  a: Pemahaman bisnis, pemahaman data, persiapan data, pemodelan, evaluasi, dan deployment. Anda sering kembali ke langkah sebelumnya.
- q: Apa itu dark launch sebuah prediksi?
  a: Model berjalan pada record asli, tetapi hanya sedikit orang yang melihat skornya, atau tidak ada. Setelah beberapa minggu Anda membandingkan hasil prediksi dan nyata sebelum memberikannya ke semua orang.
links:
- title: 'Trailhead: evaluasi sebuah model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
CRISP-DM adalah cara lama dan terkenal untuk menjalankan proyek data.

1. **Pemahaman bisnis.** Ringkas semua keinginan menjadi satu outcome.
2. **Pemahaman data.** Lihat field apa yang ada dan apa yang hilang.
3. **Persiapan data.** Gabungkan sumber dan buat field, biasanya di recipe.
4. **Pemodelan.** Jalankan beberapa versi dan bandingkan.
5. **Evaluasi.** Periksa kualitasnya, kalau bisa bersama data scientist.
6. **Deployment.** Berikan prediksi kepada pengguna.

Perhatikan betapa sedikitnya yang soal model: hanya langkah 4 dan 5. Sisanya bergantung pada seberapa baik Anda mengenal bisnis dan datanya.

Antara evaluasi dan deployment, pertimbangkan uji diam-diam. Biarkan beberapa pengguna berpengalaman melihat skor, atau beri skor record di belakang layar, dan bandingkan dengan yang benar-benar terjadi setelah beberapa minggu.

Deployment bukan akhir. Perilaku berubah, dan model menjadi usang. Pantau akurasinya di Model Manager. Banyak tim merencanakan pembangunan dan melupakan bagian ini, lalu tidak ada yang menyadari saat skor tidak lagi benar.
