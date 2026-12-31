---
title: Forecast, cluster, dan pivot di recipe
nav: Forecast, cluster, pivot
description: Selain formula, recipe bisa mendeteksi sentimen, mengisi nilai kosong, memperkirakan measure, mengelompokkan baris, dan pivot. Lihat fungsi masing-masing.
lang: id
section: recipes
number: 22
slug: how-to-forecast-cluster-and-pivot
icon: sparkles
permalink: "/id/recipes/how-to-forecast-cluster-and-pivot/"
video: 2wrjldh2BIE
start: 118.6
end: 259.1
moments:
- at: 118
  label: Sentimen dan nilai kosong
- at: 148
  label: Forecast dengan time series
- at: 176
  label: Cluster baris yang mirip
- at: 201
  label: Pivot di node Aggregate
- at: 214
  label: Tempat membaca lebih lanjut
questions:
- q: Apa fungsi pivot di node Aggregate?
  a: Mengubah nilai sebuah field menjadi kolom. Misalnya, tiap wilayah mendapat kolom sendiri berisi jumlah amount, dan tetap ada satu baris per bulan.
- q: Untuk apa transformasi cluster?
  a: Menaruh baris yang mirip ke dalam kelompok berdasarkan kolom pilihan Anda dan menulis kelompoknya di tiap baris. Umum dipakai untuk segmen pelanggan yang tidak ditentukan sebelumnya.
links:
- title: 'Salesforce Blogger: clustering dalam tiga langkah'
  url: https://www.salesforceblogger.com/2021/02/09/smart-elt-with-data-prep-clustering-in-three-steps/
---
Sebagian transformasi memakai machine learning dan tidak butuh kode.

- **Detect Sentiment** membaca kolom teks dan memberinya skor, atau label positif, negatif, atau netral. Hanya mendukung bahasa Inggris.
- **Predict Missing Values** mengisi celah di kolom teks dengan melihat kolom terkait.
- **Time Series Forecasting** menambah nilai masa depan sebuah measure, misalnya penjualan kuartal depan. Anda butuh tanggal.
- **Cluster** menyatukan baris yang mirip dan menulis kelompoknya di tiap baris. Pakai untuk menemukan segmen.

**Pivot** berbeda. Ini opsi di node **Aggregate**, namanya **Group Columns**, dan mengubah nilai sebuah field menjadi kolom. Anda bisa memakai sampai dua field. Pilih field dengan sedikit nilai, karena tiap nilai menambah kolom.

Di video, tiga yang terakhir masih pilot. Semuanya sudah generally available di Summer '21, jadi Anda tidak perlu lagi memintanya ke Salesforce.

Beri label jelas pada nilai prediksi, karena forecast adalah tebakan.
