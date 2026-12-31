---
title: Ubah alasan churn menjadi field dataset
nav: Alasan jadi field
description: Pakai contoh perusahaan telepon untuk beralih dari kelompok pelanggan ke alasan churn ke field seperti waktu sejak ponsel terakhir. Ini feature engineering.
lang: id
section: einstein-discovery
number: 10
slug: how-to-turn-churn-reasons-into-fields
icon: smartphone
permalink: "/id/einstein-discovery/how-to-turn-churn-reasons-into-fields/"
video: 8j8znCSR_SU
start: 764.4
end: 1107.6
moments:
- at: 764
  label: Churn di perusahaan telepon
- at: 786
  label: Empat kelompok pelanggan
- at: 826
  label: Mengapa kelompok penting
- at: 851
  label: Alasan di tiap kelompok
- at: 929
  label: Ubah alasan jadi metrik
- at: 1056
  label: Skill yang membuat perbedaan
questions:
- q: Apa itu feature engineering? Beri contoh.
  a: Membuat field input baru dari data yang Anda punya. Misalnya, ubah tanggal ganti ponsel terakhir menjadi jumlah bulan sejak pergantian itu.
- q: Bisnis bicara tentang kelompok pelanggan yang tidak ada di data Anda. Apa yang Anda lakukan?
  a: Cari tahu apakah sebuah aturan bisa membuatnya, seperti usia atau tipe paket. Sepakati aturannya dengan bisnis, tambahkan field di recipe, dan uji apakah itu memperbaiki model.
---
Sebuah perusahaan telepon ingin tahu mengapa pelanggan pergi. Jangan mulai dari tabel. Mulai dari orangnya, dan bekerja dalam tiga langkah.

1. **Kelompok.** Bisnis memikirkan remaja, pelanggan lebih tua, keluarga, dan pengguna bisnis.
2. **Alasan.** Tiap kelompok pergi karena alasannya sendiri. Remaja ingin ponsel terbaru atau punya teman di jaringan lain. Pelanggan lebih tua mungkin merasa sulit berganti ponsel. Keluarga mencari paket bundel yang bagus.
3. **Field.** Ubah tiap alasan menjadi sesuatu yang bisa diukur. "Ingin ponsel terbaru" menjadi waktu sejak ponsel terakhir diganti. "Teman di jaringan lain" menjadi jumlah panggilan ke jaringan lain.

Langkah 3 adalah yang disebut feature engineering. Field ini biasanya belum ada di data Anda.

Anda tidak akan mendapat daftar lengkap yang benar di percobaan pertama, dan itu tidak apa-apa. Jalankan versi pertama dan tambahkan field belakangan. Yang tidak berhasil adalah memuat semua kolom yang Anda punya dan berharap model menemukan alasan yang tidak pernah dicatat siapa pun.
