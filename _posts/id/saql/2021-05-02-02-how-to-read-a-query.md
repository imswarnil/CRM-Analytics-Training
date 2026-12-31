---
title: 'Struktur query SAQL: load, group, foreach, limit'
description: 'Baca query SAQL baris demi baris: muat dataset, filter sejak awal, group, bangun kolom dengan foreach, lalu urutkan, lewati, dan batasi baris.'
lang: id
section: saql
number: 2
slug: how-to-read-a-query
nav: Membaca query
icon: list-ordered
permalink: "/id/saql/how-to-read-a-query/"
video: jBpda8PQX58
start: 157
end: 341
moments:
- at: 157
  label: Kapan SAQL masuk akal
- at: 181
  label: 'load: pilih dataset'
- at: 211
  label: 'group: dari banyak baris jadi sedikit'
- at: 225
  label: 'foreach: satu baris per grup'
- at: 240
  label: Filter sebelum atau sesudah
- at: 267
  label: 'offset: lewati baris'
- at: 311
  label: Di mana menemukan query
questions:
- q: Apa fungsi statement foreach?
  a: Ia mendefinisikan kolom hasil. Untuk tiap baris atau grup ia membuat field yang Anda daftarkan, dengan nama setelah as. Langkah ini disebut proyeksi.
- q: Apa beda filter sebelum dan sesudah foreach?
  a: Sebelum foreach, ia membuang baris dataset sebelum perhitungan, yang juga lebih cepat. Sesudah foreach, ia membuang baris jadi dan bisa memakai kolom hasil hitungan seperti jumlah.
- q: Berapa baris yang dikembalikan query SAQL tanpa statement limit?
  a: Sampai 10.000. Query yang dibuat di designer biasanya punya limit 2.000 di teksnya.
snippets:
- title: Semua bagian yang umum, berurutan
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by 'Account.Type' == "Customer";
    q = group q by 'Owner.Name';
    q = foreach q generate 'Owner.Name' as 'Owner.Name', sum('Amount') as 'sum_Amount';
    q = filter q by 'sum_Amount' > 1000000;
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Panduan SAQL: tulis query pertama Anda'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
Baca query SAQL dari atas ke bawah. Tiap baris mengambil sekumpulan baris, mengubahnya, dan memberinya nama. Nama itu sering `q` di setiap baris, tetapi bisa apa saja.

1. **load** membuka dataset.
2. **filter** mempertahankan baris yang Anda butuhkan. Lakukan sejak awal, karena baris lebih sedikit membuat setiap langkah berikutnya lebih cepat.
3. **group** menyatukan baris, misalnya satu grup per divisi.
4. **foreach** membangun output: satu baris per grup, dengan kolom yang Anda sebut.
5. **order** mengurutkan.
6. **offset** melewati baris. Jarang dibutuhkan, tetapi berguna untuk "semua setelah sepuluh teratas".
7. **limit** berhenti setelah sejumlah baris.

Filter juga bisa diletakkan setelah `foreach`. Ia lalu bekerja pada hasil jadi, misalnya hanya divisi di atas satu juta.

Untuk melihatnya di org Anda, buat chart apa saja dan alihkan lens ke mode SAQL. Ubah satu hal di chart dan periksa baris mana yang berubah.
