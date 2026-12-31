---
title: 'Akun tanpa opportunity: cocokkan di SAQL'
description: Akun mana yang tidak punya opportunity? Cocokkan akun dan opportunity dengan left cogroup. Akun tanpa pasangan menampilkan nilai kosong.
lang: id
section: saql
number: 10
slug: how-to-match-accounts-and-opportunities
nav: Cocokkan, lihat celahnya
icon: unplug
permalink: "/id/saql/how-to-match-accounts-and-opportunities/"
video: i0cy9wol9Oo
start: 0.8
end: 305.0
moments:
- at: 0
  label: Pertanyaan tentang yang tidak ada
- at: 40
  label: Recipe atau query?
- at: 77
  label: Siapkan kedua query
- at: 134
  label: Periksa nama dataset dan field
- at: 221
  label: Tulis left cogroup
- at: 262
  label: Baca nilai kosong
questions:
- q: Kapan mencari akun tanpa opportunity di recipe, bukan di SAQL?
  a: Saat dataset sangat besar atau banyak dashboard butuh jawabannya. Recipe menghitungnya sekali, dan dashboard tinggal memfilter pada sebuah flag.
- q: Mengapa akun harus di sisi kiri cogroup ini?
  a: Left cogroup mempertahankan setiap grup stream pertama. Akun adalah yang ingin Anda pertahankan, meskipun tidak punya pasangan.
snippets:
- title: Setiap akun, dengan pasangannya
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = limit q 2000;
links:
- title: 'Panduan SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
"Tampilkan semua akun tanpa opportunity" adalah permintaan umum, dan sulit, karena Anda meminta record yang tidak ada. Chart biasa pada opportunity tidak bisa menampilkannya.

Idenya mencocokkan dua daftar dan melihat celahnya:

1. Taruh query pada akun dan query pada opportunity di dashboard, keduanya per nama akun.
2. Di SAQL, muat kedua dataset.
3. Pakai `cogroup` dengan `left`, supaya setiap akun bertahan, dengan atau tanpa pasangan.
4. Tampilkan nama akun dari kedua sisi, dan sebuah hitungan.

Akun yang punya deal punya nama di kedua kolom. Yang lain punya null di kolom kedua. Itulah akun yang Anda cari.

Periksa nama sebelum menjalankannya. `opportunity` dan `opportunities` bisa sama-sama ada di satu org, dan field akun mungkin bernama `Account.Name` atau `AccountId.Name`.

Dengan puluhan juta baris, kerjakan ini di recipe, bukan di setiap pemuatan halaman.
