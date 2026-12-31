---
title: Cara memilih model Einstein Discovery untuk di-deploy
nav: Pilih yang di-deploy
description: Bandingkan model dengan AUC, Gini, R², MAE, dan RMSE, lalu periksa asal kolomnya. Model yang lebih sederhana sering lebih baik untuk di-deploy.
lang: id
section: advanced-models
number: 11
slug: how-to-choose-a-model-to-deploy
icon: trophy
permalink: "/id/advanced-models/how-to-choose-a-model-to-deploy/"
video: 1vYfxiqKStU
start: 303.1
end: 455.4
moments:
- at: 303
  label: AUC di tab cross validation
- at: 328
  label: Bandingkan dua story dengan Gini
- at: 356
  label: Metrik untuk prediksi angka
- at: 394
  label: Apakah kolomnya ada di Salesforce?
- at: 433
  label: Mulai dengan model yang bagus
questions:
- q: Apa beda MAE dan RMSE?
  a: Keduanya mengukur error tipikal dalam satuan hasil, dan lebih rendah lebih baik. RMSE mengkuadratkan error dulu, jadi beberapa meleset besar menaikkannya jauh lebih banyak daripada MAE.
- q: Dua model punya kualitas hampir sama. Bagaimana memilih?
  a: Ambil yang kolomnya lebih sedikit dan mudah didapat di produksi. Lebih mudah dijelaskan dan dirawat, dan lebih sedikit yang bisa rusak.
- q: Nilai AUC berapa yang berarti model hanya menebak?
  a: 0,5. Nilai 1,0 tampak sempurna tetapi biasanya berarti sebuah kolom berisi jawabannya.
links:
- title: 'Einstein Discovery: seberapa bagus model saya?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: Node Predict di recipe
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Sekarang bandingkan kedua story. Untuk hasil ya atau tidak, pakai satu ukuran untuk keduanya, seperti Gini atau AUC.

Sebelum kolom tambahan Gini-nya 0,451. Setelah menambah dan membersihkannya, 0,450. Semua kerja itu tidak mengubah apa pun, jadi deploy yang pertama.

Untuk hasil angka, lihat tiga nilai:

- **R²**: lebih tinggi lebih baik
- **MAE**, ukuran rata-rata error: lebih rendah lebih baik
- **RMSE**, yang lebih menghukum error besar: lebih rendah lebih baik

Lalu ajukan pertanyaan praktis: dari mana kolomnya berasal? Untuk memberi skor record Salesforce, model butuh nilai itu di record. Kalau sebuah kolom datang dari sistem lain, seseorang harus membuat dan merawat cara membawanya masuk. Itu bisa butuh berbulan-bulan. Jalur lain adalah node Predict di recipe, yang memberi skor baris dataset, jadi data luar bisa dipakai di sana.

Jangan menunggu model sempurna. Pakai yang bagus sekarang, dan ganti saat data lebih baik sudah siap.
