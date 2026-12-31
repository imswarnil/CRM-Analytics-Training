---
title: 'asEquality: bind filter di query SAQL'
description: 'Di query SAQL, asEquality menulis seluruh kondisi filter: field, operator, dan nilai terpilih. Pelajari cara ia menangani satu, banyak, atau tidak ada nilai.'
lang: id
section: bindings
number: 12
slug: how-to-filter-saql-with-asequality
nav: Filter query SAQL
icon: funnel
permalink: "/id/bindings/how-to-filter-saql-with-asequality/"
video: cTMxqvR6Txc
start: 1171.4
end: 1321.6
moments:
- at: 1171
  label: Query SAQL terlihat berbeda
- at: 1210
  label: Cara SAQL menulis filter
- at: 1238
  label: Nama field tidak ada di query
- at: 1256
  label: asEquality menulis kondisinya
- at: 1288
  label: Fungsi serupa untuk group dan urutan
questions:
- q: Apa yang dikembalikan asEquality untuk satu nilai dan beberapa nilai?
  a: Untuk satu nilai ia menulis field == value. Untuk list ia memakai operator in dengan semua nilai.
- q: Apa yang dilakukan asEquality saat tidak ada baris dipilih?
  a: Ia menulis kondisi yang menerima semuanya, jadi query tidak difilter. Kalau sebuah baris dipilih dan nilainya null, ia memfilter is null.
- q: Fungsi apa yang mem-bind group by di query SAQL?
  a: asGrouping. Ia menulis satu field, atau beberapa field di antara kurung, dalam bentuk yang dibutuhkan SAQL.
snippets:
- title: Filter berdasarkan setiap stage terpilih
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{column(Stage_1.selection, ["StageName"]).asEquality("StageName")}};
    q = group q by 'Account.Name';
    q = foreach q generate 'Account.Name' as 'Account.Name', count() as 'count';
- title: Menjadi apa filternya
  lang: saql
  code: 'q = filter q by StageName in ["Prospecting", "Closed Won"];

    '
links:
- title: Filter interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-equality.html
---
Di SAQL, filter adalah sebuah kalimat: `filter q by` field, operator, dan nilai. Binding harus menulis kalimat itu, jadi `asObject` tidak membantu di sini.

`asEquality("StageName")` mengerjakannya untuk Anda. Anda memberi nama field sebagai argumen. Fungsi itu menambahkan operator dan menaruh nilai dalam bentuk yang benar. Karena itu nama field tidak terlihat di query di luar binding, yang tampak aneh pada awalnya.

Apa yang ditulisnya tergantung data:

- satu nilai dari `cell`: field sama dengan nilai
- list dari `column`: field ada di dalam list
- tidak ada pilihan: kondisi yang meloloskan semua baris

Bagian SAQL lain punya fungsi sejenis: `asGrouping`, `asOrder`, `asProjection`, `asRange`, dan `asDateRange`.

Argumennya adalah field di query yang Anda filter. Namanya bisa berbeda dari field di query sumber, jadi periksa kedua nama saat menyalin binding.
