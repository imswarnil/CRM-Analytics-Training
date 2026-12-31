---
title: 'Filter SAQL: does not contain'
description: Di video, menu filter punya contains tetapi tanpa kebalikannya. Atur contains, buka SAQL, dan taruh tanda seru sebelum kondisi untuk membaliknya.
lang: id
section: saql
number: 12
slug: how-to-filter-does-not-contain
nav: Does not contain
icon: ban
permalink: "/id/saql/how-to-filter-does-not-contain/"
video: i0cy9wol9Oo
start: 529.0
end: 667.9
moments:
- at: 529
  label: Filter yang tidak ada
- at: 575
  label: Mulai dengan contains
- at: 601
  label: Balikkan di SAQL
- at: 627
  label: Filter null untuk measure
questions:
- q: Bagaimana mengecualikan semua stage yang berisi "Closed" di SAQL?
  a: 'Taruh tanda seru sebelum kondisi dalam kurung: !(''StageName'' matches "Closed").'
- q: Apakah operator matches peka huruf besar kecil?
  a: Tidak. Ia menemukan teks di mana pun dalam nilai, apa pun huruf besar kecilnya. Ia tidak mendukung wildcard atau pencarian satu karakter.
snippets:
- title: Semuanya kecuali yang cocok
  lang: saql
  code: |
    q = load "accounts";
    q = filter q by !('Industry' matches "en");
    q = group q by 'Industry';
    q = foreach q generate 'Industry' as 'Industry', count() as 'count';
links:
- title: 'Panduan SAQL: operator perbandingan'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-comparison.html
---
Anda ingin semua industri kecuali yang namanya mengandung "en". Menu filter di video punya equals, does not equal, dan contains. Tidak ada "does not contain".

Biarkan menu mengerjakan sebagian besarnya:

1. Tambahkan filter pada industri dengan **contains** dan teks Anda.
2. Lihat hasilnya dulu. Anda seharusnya hanya melihat yang ingin dibuang, di sini Energy dan Engineering.
3. Beralih ke mode SAQL. Filter memakai kata `matches`.
4. Taruh kondisi dalam kurung dan tanda seru sebelumnya.
5. Jalankan query dan kembali ke chart.

Langkah 2 layak diluangkan waktu. Teks pendek cocok dengan lebih banyak hal daripada dugaan Anda. "en" juga bagian dari "Entertainment" dan "Government". Kalau filter dibalik tanpa melihat, Anda membuang baris yang baru disadari hilang belakangan.

Untuk angka Anda tidak butuh SAQL. Menu filter sudah punya "is null" dan "is not null".
