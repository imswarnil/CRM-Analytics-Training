---
title: Tambahkan simbol ke tabel dengan SAQL case
description: Pakai ekspresi case untuk menaruh panah atau emoji di sebelah angka di values table, dan coalesce untuk menangani nilai kosong sebelum membandingkannya.
lang: id
section: saql
number: 14
slug: how-to-add-symbols-with-case
nav: Simbol di tabel
icon: smile
permalink: "/id/saql/how-to-add-symbols-with-case/"
video: i0cy9wol9Oo
start: 947.9
end: 1092.3
moments:
- at: 947
  label: Tabel yang lebih mudah dipindai
- at: 996
  label: coalesce dan case
- at: 1020
  label: Buat di values table
- at: 1048
  label: Tabel jadi
questions:
- q: Di statement SAQL mana case bisa dipakai?
  a: Di foreach. Tidak bisa dipakai di filter, group, atau order. Buat field dengan case dulu, lalu pakai field itu di statement berikutnya.
- q: Apa yang dikembalikan case saat tidak ada kondisi benar dan tidak ada else?
  a: Null. Tambahkan else, supaya setiap baris mendapat nilai.
snippets:
- title: Label ukuran dengan simbol
  lang: saql
  code: |
    q = load "opportunities";
    q = foreach q generate 'Name' as 'Name', 'Amount' as 'Amount', (case when coalesce('Amount', 0) >= 100000 then "▲ High" when coalesce('Amount', 0) >= 20000 then "● Medium" else "▼ Low" end) as 'Size';
    q = order q by 'Amount' desc;
    q = limit q 100;
links:
- title: 'Panduan SAQL: case'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-casesearch.html
---
Tabel angka yang panjang sulit dipindai. Simbol kecil di sebelah angka langsung menunjukkan ke mana harus melihat.

Anda tidak butuh gambar. SAQL bisa menulis karakter apa pun sebagai teks, termasuk panah dan emoji:

1. Buat query dan beralih ke values table dengan field yang Anda butuhkan.
2. Buka mode SAQL.
3. Tambahkan field dengan `case`. Tiap `when` menguji kondisi dan `then` memberi simbolnya.
4. Akhiri dengan `else` dan `end`.
5. Jalankan query.

Angka kosong perlu perhatian. Null tidak bisa dibandingkan, jadi barisnya jatuh ke `else`. Kalau amount kosong harus dihitung nol, bungkus dulu dengan `coalesce`.

Tambahkan kata pada simbol, seperti "High" atau "Low". Warna saja tidak membantu orang yang tidak bisa membedakan merah dan hijau, dan teks juga tetap berfungsi di file ekspor.

Untuk warna biasa berdasarkan ambang, conditional formatting di widget lebih cepat dan tidak butuh SAQL.
