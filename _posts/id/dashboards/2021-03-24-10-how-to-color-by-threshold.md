---
title: 'Conditional formatting: merah, kuning, hijau'
nav: Merah, kuning, hijau
description: 'Atur conditional formatting pada gauge: pilih measure, bagi menjadi tiga bin, pilih warnanya, dan beri nama rendah, sedang, serta tinggi.'
lang: id
section: dashboards
number: 10
slug: how-to-color-by-threshold
icon: traffic-cone
permalink: "/id/dashboards/how-to-color-by-threshold/"
video: 947dd51bXE4
start: 1.1
end: 100.2
moments:
- at: 1
  label: Mengapa memberi warna pada angka
- at: 15
  label: Pilih dua batasnya
- at: 40
  label: 'Bin pertama: di bawah 26 juta'
- at: 54
  label: Bin kedua berwarna kuning
- at: 78
  label: Bin ketiga berwarna hijau
questions:
- q: Apa yang perlu Anda ketahui sebelum mengatur batas warna?
  a: Apa yang dianggap baik dan buruk oleh bisnis, dan siapa yang memutuskannya. Warna tanpa batas yang disepakati memicu perdebatan dan tidak membantu siapa pun bertindak.
- q: Apakah merah, kuning, dan hijau cukup untuk menunjukkan status?
  a: Tidak untuk semua orang, karena ada yang tidak bisa membedakan merah dan hijau. Beri juga label seperti rendah, sedang, dan tinggi pada tiap bin.
---
Sebuah gauge menunjukkan 40 juta. Apakah itu bagus? Conditional formatting menjawab dengan warna.

1. Pilih widget dan buka **Conditional Formatting** di propertinya.
2. Pilih measure, di sini jumlah amount, dan bekerja dengan bin. Bin adalah rentang nilai dengan warnanya sendiri.
3. Atur bin pertama untuk semua di bawah 26 juta, warnai merah, dan beri label "Low".
4. Tambahkan bin kedua sampai 65 juta, berwarna kuning, berlabel "Medium".
5. Bin terakhir mengambil semua di atasnya. Buat hijau dan beri label "High".
6. Simpan.

Label itu sepadan dengan satu menit tambahannya. Label membantu orang yang tidak bisa membedakan merah dan hijau, dan menjelaskan warna kepada pengguna baru.

Batas di video hanya untuk latihan. Di proyek sungguhan, tanyakan kepada pemilik metriknya.

Ingat juga bahwa batas tidak mengikuti filter. Kalau 65 juta bagus untuk seluruh perusahaan, satu wilayah akan merah sepanjang tahun.
