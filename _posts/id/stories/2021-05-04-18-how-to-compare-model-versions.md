---
title: 'Bandingkan versi model: perubahan baik dan buruk'
nav: Bandingkan dua perubahan
description: Membuang outlier memangkas error rata-rata dari 129 ke 85. Membuang city menaikkannya ke 164. Lihat cara menguji satu perubahan dan kembali.
lang: id
section: stories
number: 18
slug: how-to-compare-model-versions
icon: git-compare
permalink: "/id/stories/how-to-compare-model-versions/"
video: N1Z7GYS16Ug
start: 1852.0
end: 2075.7
moments:
- at: 1852
  label: Versi tanpa outlier
- at: 1878
  label: R² dan MAE sama-sama turun
- at: 1934
  label: Tidak semua peringatan benar
- at: 1987
  label: Penjualan besar butuh model sendiri
- at: 2031
  label: 'Tanpa city: jauh lebih buruk'
- at: 2048
  label: Kembali ke versi lama
questions:
- q: Mengapa hanya mengubah satu pengaturan antara dua versi model?
  a: Kalau mengubah dua hal dan kualitasnya bergerak, Anda tidak tahu mana penyebabnya. Satu perubahan per versi memberi jawaban jelas.
- q: Apa yang harus Anda catat untuk tiap versi model?
  a: Apa yang diubah, mengapa, jumlah baris, dan metrik utama. Tanpa catatan, daftar versi sulit dipakai sebulan kemudian.
---
Dua peringatan, dua uji, dua hasil berbeda.

**Uji 1: tanpa baris di atas 1.100.** Hanya sebagian kecil baris yang hilang. R² turun sedikit, tetapi MAE turun dari 129 ke 85. R² yang lebih rendah lebih jujur, karena nilai ekstrem tidak lagi membantunya. Perubahan ini layak dipertahankan.

**Uji 2: tanpa kolom city.** Alat sudah memperingatkan bahwa city prediktor kuat. Tanpanya, R² turun banyak dan MAE naik ke 164. City adalah alasan nyata, bukan kebocoran. Perubahan ini dibuang.

Anda bisa kembali di riwayat versi, atau menghapus versi yang buruk.

Ingat arti uji pertama bagi pengguna. Model sekarang hanya mengenal penjualan sampai 1.100. Untuk yang lebih besar Anda butuh model kedua.

Bersiaplah untuk banyak putaran seperti ini. Ubah satu hal, jalankan, bandingkan, putuskan. Peringatan memberi tahu apa yang diuji, dan metrik memberi tahu apakah itu membantu.
