---
title: 'Pakai prediksi di record: rencanakan, ubah, simpan'
nav: Pakai di record
description: Manajer merencanakan kacamata hitam untuk Agustus, mendapat 497, mengubah promosi, dan melihat 903. Menyimpan record juga menulis skor ke field.
lang: id
section: deploy-predictions
number: 11
slug: how-to-use-one-on-a-record
icon: mouse-pointer-click
permalink: "/id/deploy-predictions/how-to-use-one-on-a-record/"
video: yS1hQtdjGr4
start: 2110.3
end: 2254.9
moments:
- at: 2110
  label: Field tersimpan masih kosong
- at: 2130
  label: Simpan record untuk menyimpan skor
- at: 2155
  label: 'Contoh lebih baik: penjualan mendatang'
- at: 2193
  label: Biarkan jumlah kosong
- at: 2205
  label: 497, dengan alasan
- at: 2229
  label: Ubah promosi ke display
questions:
- q: Kartu menampilkan skor, tetapi prediction field di record yang sama kosong. Mengapa?
  a: Kartu menghitung skornya saat halaman dibuka. Field ditulis saat record disimpan atau saat scoring job berjalan, dan keduanya belum terjadi.
- q: Mengapa record yang sudah selesai contoh buruk untuk demo prediksi?
  a: Hasilnya sudah diketahui, jadi tidak ada lagi yang diputuskan. Pakai record terbuka atau baru, yang perubahannya masih bisa memengaruhi outcome.
---
Di record lama kartu menampilkan 221. Jumlah nyatanya 120, jadi model ini tidak terlalu akurat. Prediction field masih kosong pada saat itu. Buka record untuk diedit dan simpan, bahkan tanpa perubahan, dan 221 ditulis ke field.

Tetapi penjualan lama bukan pemakaian sebenarnya. Ini yang sebenarnya:

1. Manajer di Boston membuat record untuk Agustus depan: kacamata hitam, diskon kecil, tanpa promosi. Jumlahnya dibiarkan kosong.
2. Kartu memprediksi 497 dan menampilkan alasannya. Boston dan Agustus sama-sama membantu.
3. Ia menyarankan promosi lain, display.
4. Manajer mengubah promosi dan menyimpan. Prediksinya sekarang 903, dan field berisi angka yang sama.

Jadi pengguna mendapat angka, alasan, dan sesuatu untuk dilakukan, semua di halaman tempat pekerjaan berlangsung.

Beri tahu pengguna bahwa ini perkiraan. Model belajar dari penjualan lama, dan promosinya mungkin tidak bekerja sebaik itu lain kali.
