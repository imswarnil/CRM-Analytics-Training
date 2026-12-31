---
title: 'Ubah kolom jadi baris: siapkan query'
description: Tahun lalu dan tahun ini ada di dua kolom, jadi tidak bisa dikelompokkan per tahun. Buat keduanya di compare table agar SAQL bersih, siap jadi baris.
lang: id
section: saql
number: 3
slug: how-to-prepare-columns-for-rows
nav: Dua tahun, dua kolom
icon: columns-2
permalink: "/id/saql/how-to-prepare-columns-for-rows/"
video: jBpda8PQX58
start: 337.1
end: 671.4
moments:
- at: 337
  label: Dua measure, tanpa field tahun
- at: 404
  label: Bentuk yang diinginkan
- at: 431
  label: Contoh di spreadsheet
- at: 537
  label: Mulai query di compare table
- at: 591
  label: Filter dan kolom kloning
- at: 639
  label: Namai kolom
questions:
- q: Mengapa Anda mengubah kolom menjadi baris di query?
  a: Saat tiap periode adalah kolom sendiri, tidak ada field untuk periode. Anda tidak bisa mengelompokkan, mewarnai, atau memfilternya sampai periode menjadi nilai dalam satu kolom.
- q: Mengapa memberi nama jelas pada kolom compare table sebelum membuka SAQL?
  a: Nama itu menjadi alias di query. Last_Year jauh lebih mudah diikuti daripada A atau B saat Anda mengedit teksnya.
snippets:
- title: Dua bentuk
  lang: text
  code: |
    now:   Type       2018   2019
           Customer   5000   10000

    goal:  Type       Year   Amount
           Customer   2018   5000
           Customer   2019   10000
---
Compare table bisa menampilkan tahun lalu dan tahun ini berdampingan. Tetapi keduanya dua measure terpisah, dan tidak ada di tabel yang menyebut "year". Anda tidak bisa menaruh tahun di sumbu.

Tujuannya bentuk lain: satu kolom untuk tahun, satu untuk amount, dan satu baris per tahun. Di spreadsheet ini disebut transpose atau unpivot.

Pertama biarkan compare table menulis dasarnya:

1. Buat query dengan jumlah amount dan tanpa pengelompokan.
2. Beralih ke compare table.
3. Tambahkan filter kolom: tipe akun, tipe opportunity, dan close date di tahun sebelumnya.
4. Kloning kolom dan ubah hanya filter tanggalnya ke tahun berjalan.
5. Ganti nama kolom menjadi tahun lalu dan tahun berjalan.

Ganti nama sebelum membuka SAQL. Nama itu masuk ke query, dan Anda membutuhkannya di langkah berikutnya. Dengan huruf seperti A dan B, mudah salah pakai.
