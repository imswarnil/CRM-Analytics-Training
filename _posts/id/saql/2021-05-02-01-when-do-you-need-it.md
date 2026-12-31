---
title: Kapan Anda butuh SAQL?
description: SAQL adalah bahasa query di balik setiap chart CRM Analytics. Buat sebanyak mungkin di compare table dulu, dan tulis SAQL hanya untuk sisanya.
lang: id
section: saql
number: 1
slug: when-do-you-need-it
nav: Kapan menulis SAQL
icon: lightbulb
permalink: "/id/saql/when-do-you-need-it/"
video: jBpda8PQX58
start: 3
end: 157
moments:
- at: 3
  label: Apa itu SAQL
- at: 28
  label: Lihat compare table dulu
- at: 70
  label: Running total, peringkat, dan perubahan
- at: 125
  label: Di mana query berjalan
- at: 155
  label: Kepanjangan huruf-hurufnya
questions:
- q: Apa yang dicoba sebelum menulis SAQL?
  a: Pertama chart biasa, lalu compare table dengan formula dan filter kolomnya. Kalau nilainya milik baris satuan dan banyak dashboard membutuhkannya, buat di recipe.
- q: Di mana query SAQL berjalan?
  a: Di query engine CRM Analytics, saat lens atau dashboard meminta data. Ia tidak mengubah dataset.
snippets:
- title: Seperti apa bar chart sederhana dalam SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 2000;
links:
- title: 'Panduan SAQL: tulis query pertama Anda'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
SAQL singkatan dari Salesforce Analytics Query Language. Setiap chart yang Anda buat dengan klik menjadi SAQL di belakang layar. Menulisnya sendiri berarti Anda mengubah teks itu.

Jalani langkah demi langkah sebelum menulisnya:

1. Bisakah chart biasa menjawab pertanyaannya?
2. Kalau tidak, bisakah **compare table**? Ada running total, peringkat, perubahan dari periode sebelumnya, sliding window, dan filter terpisah untuk tiap kolom.
3. Apakah nilainya sebaiknya menjadi field di dataset, dibuat di recipe?
4. Kalau jawabannya tetap tidak, pakai SAQL.

Bahkan saat itu, mulai di compare table. Buat kolom dan filter yang bisa dibuat, lalu buka tampilan SAQL. Anda mendapat nama field dan filter tanggal yang benar tanpa usaha, dan hanya mengubah bagian terakhir.

Query berjalan lagi setiap kali ada yang membuka atau memfilter dashboard. Perhitungan berat yang sama untuk semua orang lebih baik dikerjakan sekali, saat data dimuat.
