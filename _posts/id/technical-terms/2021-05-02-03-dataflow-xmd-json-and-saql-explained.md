---
title: Penjelasan dataflow, XMD, dashboard JSON, dan SAQL
nav: Empat istilah penting
description: 'Empat istilah teknis dalam bahasa sederhana: dataflow dan recipe menyiapkan data, XMD mengatur tampilan field, JSON menggambarkan dashboard, SAQL adalah query.'
lang: id
section: technical-terms
number: 3
slug: dataflow-xmd-json-and-saql-explained
icon: book-open
permalink: "/id/technical-terms/dataflow-xmd-json-and-saql-explained/"
video: gIba679YfL0
start: 220.6
end: 323.8
moments:
- at: 220
  label: Setiap chart adalah kumpulan instruksi
- at: 251
  label: Dataflow dan recipe
- at: 266
  label: 'XMD: label, format, dan warna'
- at: 292
  label: Dashboard JSON
- at: 306
  label: SAQL
questions:
- q: Apa itu XMD di CRM Analytics?
  a: 'Extended metadata: file JSON yang menempel pada dataset, berisi label field, format angka, warna, dan action. Ia mengubah tampilan data, bukan datanya.'
- q: Apa itu SAQL, dan apakah Anda harus menguasainya?
  a: Bahasa query di balik lens dan dashboard. Builder menuliskannya untuk Anda, jadi Anda hanya butuh untuk query yang tidak bisa dibuat builder.
snippets:
- title: 'Query SAQL kecil: amount per stage'
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Salesforce Developers: gambaran dashboard JSON'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
- title: 'Salesforce Developers: struktur file XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-json.html
---
Chart adalah hasil dari instruksi: data mana, filter mana, group mana, measure mana, tipe chart apa, warna apa. Istilah teknis adalah nama untuk tempat instruksi itu disimpan.

- **Dataflow dan recipe** memindahkan data dari sumber ke dataset dan mengubahnya di perjalanan.
- **XMD** (extended metadata) milik dataset. Isinya label, format angka, warna, dan action. Anggap sebagai cat: mengubah tampilan, tidak pernah nilainya.
- **Dashboard JSON** adalah dashboard yang ditulis sebagai teks. Isinya daftar setiap query dan widget, dan bagaimana mereka saling memengaruhi.
- **SAQL** adalah bahasa query. Susun chart dengan klik dan CRM Analytics menulis SAQL untuk Anda. Anda menulisnya sendiri hanya saat klik tidak cukup.

Dua yang pertama ada di lapisan data, dua yang terakhir di dashboard.

Di awal, cukup tahu yang mana yang sedang dibicarakan rekan Anda.
