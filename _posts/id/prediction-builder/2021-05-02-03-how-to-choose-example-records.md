---
title: Pilih data yang dipelajari Einstein
description: Beri tahu Prediction Builder field mana yang berisi jawaban dan record lama mana untuk belajar. Butuh minimal 400 record, dengan 100 tiap jawaban.
lang: id
section: prediction-builder
number: 3
slug: how-to-choose-example-records
nav: Pilih record contoh
icon: history
permalink: "/id/prediction-builder/how-to-choose-example-records/"
video: xnCiaQRCIX8
start: 223.1
end: 390.0
moments:
- at: 223
  label: Field yang berisi jawaban
- at: 259
  label: Belajar dari record lama
- at: 290
  label: Invoice lama dan invoice terbuka
- at: 331
  label: Periksa datanya
- at: 348
  label: Jumlah record minimum
questions:
- q: Berapa record yang dibutuhkan prediksi ya atau tidak?
  a: Minimal 400 record lama, dengan minimal 100 ya dan 100 tidak. Lebih banyak record biasanya memberi hasil lebih baik.
- q: Apa beda example set dan prediction set?
  a: Example set berisi record yang hasilnya sudah diketahui, dan model belajar darinya. Prediction set berisi record terbuka yang akan mendapat skor.
- q: Mengapa invoice terbuka harus di luar example set?
  a: Hasilnya belum diketahui. Invoice yang belum dibayar akan dihitung tidak telat, dan model akan belajar sesuatu yang salah.
---
Einstein belajar dari kasus yang akhirnya sudah Anda ketahui. Beri tahu ia dua hal.

**Apa jawabannya?** Contohnya memakai formula field yang bernilai true kalau invoice dibayar telat. Kalau jawabannya bisa dimasukkan ke report, Anda bisa memprediksinya. Builder juga memungkinkan Anda mendeskripsikan ya dan tidak dengan filter, jadi tidak selalu butuh field baru.

**Record mana yang sudah selesai?** Invoice berstatus Pending belum punya jawaban. Invoice lainnya sudah punya. Filter "status bukan Pending" memberi record untuk belajar. Yang pending adalah yang akan mendapat skor.

Lalu lihat data checker di kanan. Anda butuh minimal:

- 400 record lama secara total
- 100 dengan jawaban ya
- 100 dengan jawaban tidak

Ia juga menampilkan berapa record terbuka yang akan diberi skor.

5.000 invoice dengan hanya 40 yang telat tidak cukup. Pakai segment lebih luas atau rentang waktu lebih panjang.
