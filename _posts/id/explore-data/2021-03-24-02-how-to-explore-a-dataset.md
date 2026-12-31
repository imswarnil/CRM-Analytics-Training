---
title: Jelajahi dataset di lens
nav: Jelajahi dataset
description: Buka dataset, ubah measure, kelompokkan dan pecah bar-nya, tampilkan tiga teratas saja, dan filter barisnya, tanpa menulis kode apa pun.
lang: id
section: explore-data
number: 2
slug: how-to-explore-a-dataset
icon: chart-bar
permalink: "/id/explore-data/how-to-explore-a-dataset/"
video: G3NLtd5A1VM
start: 175.0
end: 335.3
moments:
- at: 175
  label: Buka dataset
- at: 200
  label: Ubah measure
- at: 230
  label: Kelompokkan dan pecah chart
- at: 257
  label: Batalkan langkah Anda
- at: 269
  label: Tampilkan tiga teratas
- at: 319
  label: Tambahkan filter
questions:
- q: Bagaimana menampilkan 10 akun teratas berdasarkan amount di lens?
  a: Atur measure ke jumlah amount, kelompokkan per nama akun, urutkan dari tinggi ke rendah, lalu atur batas query ke 10.
- q: Apa perbedaan filter dan batas query?
  a: Filter membuang baris sebelum angkanya dihitung. Batas hanya memotong jumlah baris hasil yang ditampilkan, jadi efeknya bergantung pada urutan.
snippets:
- title: Tiga akun teratas berdasarkan amount
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'AccountId.Name';
    q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'Total';
    q = order q by 'Total' desc;
    q = limit q 3;
---
Pilih dataset di Analytics Studio dan dataset itu terbuka sebagai lens, dengan satu bar yang menghitung semua baris. Kalau dataset baru tidak terlihat, muat ulang halamannya.

Dari sini Anda membentuk pertanyaannya:

- **Measure**: pilih namanya untuk mengganti hitungan baris menjadi, misalnya, jumlah amount. Anda bisa menambah measure kedua.
- **Group**: pilih field untuk bar-nya, misalnya tipe akun.
- **Trellis**: pecah chart menjadi chart kecil, satu untuk tiap tipe opportunity.
- **Filter**: simpan hanya sebagian baris, berdasarkan dimension, tanggal, atau measure.
- **Query limit**: tampilkan hanya beberapa hasil pertama.

Undo membawa Anda mundur satu langkah demi satu, jadi silakan bereksperimen.

Batas inilah yang paling sering menimbulkan kesalahan. Ia memotong daftar setelah diurutkan. Urutkan amount dari tinggi ke rendah dan batas tiga memberi tiga yang terbaik. Urutkan sebaliknya dan Anda mendapat tiga yang terburuk. Tanpa urutan sama sekali, tiga yang terlihat tidak berarti apa-apa.
