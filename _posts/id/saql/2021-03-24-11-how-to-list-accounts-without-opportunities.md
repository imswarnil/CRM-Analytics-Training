---
title: Daftar akun tanpa opportunity di SAQL
description: Filter daftar yang dicocokkan pada is null, buang kolom pembantu, dan periksa hasilnya. Sekarang anti join memberi daftar sama dengan baris lebih sedikit.
lang: id
section: saql
number: 11
slug: how-to-list-accounts-without-opportunities
nav: Sisakan celahnya saja
icon: filter-x
permalink: "/id/saql/how-to-list-accounts-without-opportunities/"
video: i0cy9wol9Oo
start: 304.8
end: 528.9
moments:
- at: 304
  label: Filter pada is null
- at: 335
  label: Atau filter pada hitungan nol
- at: 364
  label: Buang kolom pembantu
- at: 414
  label: Taruh di dashboard
- at: 444
  label: Bandingkan dengan daftar lain
questions:
- q: Apa yang dilakukan anti join di SAQL?
  a: Ia mengembalikan baris stream pertama yang tidak punya pasangan di stream kedua. Semi join kebalikannya dan hanya mengembalikan baris yang punya pasangan.
- q: Mengapa filter pada nama akun kosong tidak bisa diletakkan sebelum foreach?
  a: Null baru muncul setelah kedua stream dicocokkan dan diproyeksikan. Sebelum itu tidak ada kolom semacam itu untuk difilter.
- q: Bagaimana menguji nilai kosong di SAQL?
  a: Dengan is null dan is not null. Perbandingan dengan == tidak berfungsi, karena null tidak bisa dibandingkan.
snippets:
- title: Cara di video
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = filter q by 'Opp_Account' is null;
    q = foreach q generate 'Name' as 'Name', 'count' as 'count';
- title: 'Lebih singkat sekarang: anti join'
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = join acc by ('Id') anti, opp by ('AccountId');
    q = foreach q generate 'Id' as 'Id', 'Name' as 'Name';
    q = limit q 2000;
links:
- title: 'Panduan SAQL: semi dan anti join'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-join-semi-anti.html
---
Daftar yang dicocokkan punya null untuk tiap akun tanpa opportunity. Dua baris menyelesaikan pekerjaannya.

1. **Filter** baris jadi dengan `is null`. Hanya akun tanpa pasangan yang tersisa.
2. **Proyeksikan lagi** tanpa kolom pembantu. Ia dibutuhkan untuk pengujian, tetapi sekarang kosong di setiap baris.

Anda juga bisa menghitung opportunity dan mempertahankan baris yang hitungannya nol. Pilih versi yang menurut Anda lebih mudah dibaca.

Lalu periksa jawabannya. Taruh chart kedua di sebelahnya berisi akun yang punya opportunity. Tidak boleh ada nama di keduanya. Ini butuh satu menit, dan menangkap nama field yang salah, yang kalau tidak akan memasukkan setiap akun ke daftar.

SAQL sekarang punya cara lebih singkat yang tidak ada di video: `join` dengan `anti`. Ia mengembalikan baris stream pertama yang tidak punya pasangan di stream kedua. Pakai pada ID record, karena dua akun bisa bernama sama.
