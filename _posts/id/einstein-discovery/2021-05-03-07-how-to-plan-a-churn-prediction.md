---
title: Rencanakan prediksi churn pelanggan
nav: 'Contoh: churn pelanggan'
description: 'Pakai enam pertanyaan rencana pada churn pelanggan: tentukan flag, jendela waktu, tingkat baris, riwayat, dan input yang harus dihindari.'
lang: id
section: einstein-discovery
number: 7
slug: how-to-plan-a-churn-prediction
icon: user-minus
permalink: "/id/einstein-discovery/how-to-plan-a-churn-prediction/"
video: 8j8znCSR_SU
start: 4.4
end: 127.6
moments:
- at: 4
  label: Masalah dan flag
- at: 17
  label: Setiap pelanggan suatu hari pergi
- at: 45
  label: Pakai jendela waktu
- at: 57
  label: Satu baris per pelanggan
- at: 82
  label: Keluarkan alasan churn
questions:
- q: Bagaimana mendefinisikan flag churn untuk prediksi?
  a: Ikat ke sebuah periode, misalnya "berhenti membeli dalam 12 bulan". Maka setiap pelanggan dinilai dengan aturan yang sama.
- q: Apa itu peringatan strong indicator di Einstein Discovery?
  a: Artinya satu input menjelaskan hampir seluruh outcome. Sering field itu diisi setelah kejadian, jadi periksa dan biasanya buang.
---
Ini enam pertanyaan rencana lagi, sekarang dengan jawaban nyata untuk proyek churn.

- **Masalah:** kita ingin lebih sedikit pelanggan yang pergi.
- **Variabel:** flag yang bernilai true saat pelanggan berhenti berbisnis dengan kita.
- **Titik lemah:** cepat atau lambat semua orang berhenti. Jadi tambahkan jendela, misalnya satu, dua, atau tiga tahun, dan hitung hanya pelanggan yang pergi di dalamnya.
- **Tingkat baris:** tiap baris satu pelanggan.
- **Riwayat:** pilih berapa tahun yang dimuat, dan pastikan cocok dengan jendelanya.
- **Input:** field yang bisa diketahui sebelum pelanggan pergi.

Jebakannya adalah alasan churn. Ia hanya bernilai untuk pelanggan yang sudah hilang, jadi membocorkan jawaban. Einstein Discovery biasanya menyadarinya dan menampilkan peringatan strong indicator, tetapi lebih baik Anda sendiri yang membuang field seperti itu.

Semua ini butuh satu rapat singkat. Lakukan sebelum memuat data apa pun, karena mengubah definisi belakangan berarti membangun dataset lagi.
