---
title: Uji rencana penjualan di halaman Predictions
nav: Uji rencana penjualan
description: Masukkan kota, bulan, dan produk di halaman Predictions, tandai diskon sebagai hal yang bisa diubah, lalu bandingkan opsi yang disarankan.
lang: id
section: stories
number: 14
slug: how-to-test-a-sales-plan
icon: wand-sparkles
permalink: "/id/stories/how-to-test-a-sales-plan/"
video: N1Z7GYS16Ug
start: 895.3
end: 1050.8
moments:
- at: 895
  label: What-if di dalam model
- at: 942
  label: Boston, Mei, jersey
- at: 958
  label: Tandai diskon bisa diubah
- at: 970
  label: Tiga diskon untuk dipilih
- at: 1010
  label: 811 dibanding rata-rata biasa
- at: 1027
  label: Alasan angkanya
questions:
- q: Mengapa prediksi kadang tidak menampilkan saran perbaikan?
  a: Field yang Anda tandai bisa diubah sudah punya nilai terbaik, atau tidak ada nilai lain yang cukup menaikkan hasil. Bisa juga karena tidak ada field yang ditandai.
- q: Bagaimana memakai halaman Predictions untuk menunjukkan model ke bisnis?
  a: Masukkan dua atau tiga kasus yang mereka kenal baik dan bandingkan hasilnya dengan pengalaman mereka. Kalau sebuah alasan terdengar salah bagi mereka, periksa data sebelum deploy.
---
Anda tidak perlu deploy model untuk mencobanya. Halaman Predictions bekerja seperti kartu yang nanti dilihat pengguna, tetapi hanya di dalam model.

1. Pilih nilai yang Anda ketahui. Di contoh: Boston, Mei, jersey, tanpa promosi.
2. Tandai diskon sebagai nilai yang bisa Anda ubah.
3. Baca prediksinya. Hasilnya 811 barang.
4. Lihat sarannya. Diskon 5%, 10%, atau 20% akan menaikkan angka, dan tiap opsi menunjukkan seberapa besar.

Pilih 10% dan prediksi naik. Tidak ada saran lagi yang muncul, karena tidak ada yang lebih baik untuk field itu.

Apakah 811 banyak? Bandingkan dengan rata-rata yang Anda tahu: 335 untuk semua baris, dan sekitar 800 untuk Boston. Jadi itu hasil normal untuk kota yang kuat.

Halaman ini juga mendaftar alasan utama tiap prediksi. Ini cara bagus menunjukkan ide ke manajer sebelum apa pun muncul di Salesforce. Opsinya adalah perkiraan dari penjualan lama, bukan janji.
