---
title: Warna gradien di bar chart dengan conditional formatting
nav: Warna bar gradien
description: Buat chart amount per industri, sesuaikan dengan dashboard gelap, hapus legend, dan warnai bar dari muda ke pekat dengan gradien.
lang: id
section: dashboards
number: 13
slug: how-to-color-bars-with-a-gradient
icon: palette
permalink: "/id/dashboards/how-to-color-bars-with-a-gradient/"
video: 947dd51bXE4
start: 565.5
end: 668.0
moments:
- at: 565
  label: Amount per industri
- at: 592
  label: Tambahkan chart dan query-nya
- at: 626
  label: Tema gelap tanpa legend
- at: 646
  label: Warnai bar dengan gradien
questions:
- q: Kapan memakai gradien dan kapan memakai bin?
  a: Gradien menunjukkan nilai lebih besar atau lebih kecil tanpa menilainya. Bin dipakai untuk batas tetap, seperti di bawah target dan sesuai target.
- q: Bagaimana menambah chart tanpa membuat query lebih dulu?
  a: Seret widget chart ke canvas dan klik tombol chart di tengahnya. Buat query di sana, dan query itu terhubung ke widget.
---
Gradien mewarnai tiap bar menurut nilainya. Makin tinggi amount, makin kuat warnanya. Anda tidak perlu menetapkan batas apa pun.

1. Seret widget chart ke canvas dan klik tombol chart di tengahnya.
2. Kelompokkan per industri dan ambil sum dari amount. Urutkan bar, lalu pilih Done.
3. Beri widget judul, misalnya "Amount by Industry".
4. Pilih tema gelap dan latar gelap, supaya chart cocok dengan dashboard gelap.
5. Sembunyikan legend. Judulnya sudah menjelaskan isi bar.
6. Buka **Conditional Formatting**, terapkan pada sum dari amount, dan pilih gradien, bukan bin.
7. Simpan dan periksa di pratinjau.

Gradien hanya menyatakan lebih banyak atau lebih sedikit. Ia tidak menyatakan baik atau buruk. Kalau ada target, pakai bin dengan label.
