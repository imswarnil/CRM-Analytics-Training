---
title: Nilai default dan offset bulan fiskal di dataflow
description: Pilih field yang kurang di node sfdcDigest, atur offset bulan fiskal pada tanggal, dan ganti nilai dimension yang kosong dengan default seperti N/A.
lang: id
section: dataflows
number: 15
slug: how-to-set-default-values-and-fiscal-offset
nav: Default dan offset fiskal
icon: calendar-cog
permalink: "/id/dataflows/how-to-set-default-values-and-fiscal-offset/"
video: RMf50gmKnng
start: 1480.1
end: 1561.6
moments:
- at: 1480
  label: Tambahkan field yang kurang
- at: 1499
  label: Atur offset bulan fiskal
- at: 1521
  label: Nilai default untuk dimension
- at: 1542
  label: Field multinilai
questions:
- q: Tahun fiskal perusahaan mulai Oktober. Apa yang Anda ubah?
  a: Atur fiscal month offset ke 9 pada field tanggal di dataflow. Pakai offset yang sama untuk semua tanggal di satu dataset, atau filter fiskal bisa memberi hasil salah.
- q: Sebagian baris hilang dari bar chart yang dikelompokkan per wilayah. Apa kemungkinan penyebabnya?
  a: Baris dengan wilayah null. Beri dimension nilai default seperti N/A, supaya muncul sebagai grup tersendiri.
links:
- title: 'Trailhead: mengekstrak data Salesforce ke CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Node sfdcDigest adalah tempat Anda mengatur field yang dibaca dari Salesforce. Klik node-nya untuk mengubahnya.

- **Field yang kurang:** buka daftar field, pilih field-nya, dan ia diteruskan ke node berikutnya.
- **Tahun fiskal:** buka field tanggal dan atur fiscal month offset. Ini jumlah bulan setelah Januari, jadi Oktober adalah 9.
- **Nilai default:** beri tiap dimension default seperti "N/A". Nilai kosong bisa merusak grup Anda, dan bar chart mungkin tidak menunjukkan bahwa nilai itu ada.
- **Field multinilai:** tandai sebagai multinilai dan atur pemisahnya.

Perubahan di node digest mengalir ke semua node di bawahnya. Perbarui dataflow dan jalankan, lalu periksa nilai barunya di dataset.
