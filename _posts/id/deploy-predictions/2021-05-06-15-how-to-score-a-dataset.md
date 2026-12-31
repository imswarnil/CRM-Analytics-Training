---
title: Tambahkan prediksi ke dataset dengan dataflow
nav: Beri skor dataset
description: Muat dataset, tambahkan node prediksi, daftarkan hasilnya, dan jalankan. Sekarang recipe bisa melakukan hal sama dan juga menambah alasan serta perbaikan.
lang: id
section: deploy-predictions
number: 15
slug: how-to-score-a-dataset
icon: table-properties
permalink: "/id/deploy-predictions/how-to-score-a-dataset/"
video: rrJG90wzjqw
start: 318.9
end: 569.2
moments:
- at: 318
  label: Dataflow khusus scoring
- at: 369
  label: Muat dataset, tambahkan node
- at: 413
  label: Prediksi dan kolom baru
- at: 453
  label: Pakai data live, bukan data latih
- at: 467
  label: Daftarkan dataset yang diberi skor
- at: 547
  label: Disimpan tidak sama dengan dijalankan
questions:
- q: Apa yang ditambahkan recipe ke dataset yang tidak ditambahkan dataflow, saat keduanya memakai prediksi?
  a: Keduanya menambah prediksinya. Recipe juga bisa menambah alasan teratas dan saran perbaikan sebagai kolom.
- q: Mengapa sebaiknya tidak memberi skor dataset yang dipakai melatih model?
  a: Hasilnya sudah diketahui, dan dataset itu mungkin hanya di-refresh sebulan sekali. Pengguna butuh skor untuk record terbuka dari data terkini.
links:
- title: Buat aplikasi cerdas dengan node Predict di recipe
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Dataflow-nya punya tiga node.

1. **Load.** Node edgemart membaca dataset yang sudah ada.
2. **Predict.** Node prediksi mengambil data itu, memakai prediksi tanpa objek, dan menulis hasilnya ke kolom baru, seperti predicted_dailyQTY.
3. **Register.** Node terakhir menyimpan dataset baru, misalnya DailySales_Scored.

Perbarui dataflow lalu jalankan. Di video presenter menunggu hasil yang tidak pernah datang, karena ia hanya menyimpannya. Periksa job di monitor.

Pilih juga input yang benar. Demo memuat data latih supaya singkat. Di kehidupan nyata Anda memuat dataset live di balik dashboard, dan menjalankan job sesering data itu berubah.

Dataflow hanya mengembalikan prediksi. Untuk proyek baru, pakai recipe dengan node **Discovery Predict**. Ia juga bisa menyimpan alasan teratas dan perbaikan, jadi dashboard bisa menyatakan mengapa sebuah deal berskor rendah.
