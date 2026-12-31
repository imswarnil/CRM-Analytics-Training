---
title: 'Tipe query: aggregateflex, saql, soql'
description: Tipe query menentukan cara menulis binding. Pelajari mengenali step aggregateflex, grain, saql, staticflex, dan soql di dashboard JSON.
lang: id
section: bindings
number: 2
slug: query-types-explained
nav: Tipe query
icon: layers
permalink: "/id/bindings/query-types-explained/"
video: vVw8j_tw7KQ
start: 365.5
end: 768.8
moments:
- at: 365
  label: Aggregate flex, bentuk ringkas
- at: 444
  label: Grain, values table lama
- at: 469
  label: Query SAQL
- at: 519
  label: Query kustom dengan nilai sendiri
- at: 574
  label: Query langsung dan Apex
- at: 674
  label: 'Contoh: baca pengguna yang login'
questions:
- q: Apa itu query bentuk ringkas (compact form)?
  a: Query yang disimpan sebagai properti JSON terpisah, seperti measure, group, dan filter. Anda mendapatkannya saat membuat chart dengan klik, dan tipenya biasanya aggregateflex.
- q: Kapan Anda memakai step Apex?
  a: Saat dataset maupun SOQL tidak bisa memberi datanya, misalnya saat harus memanggil API lain atau menjalankan logika rumit. Butuh Apex REST class dan developer yang merawatnya.
- q: Apakah step soql ikut faceting?
  a: Tidak. Hasilnya tetap bisa memfilter query lain, tetapi Anda harus menulis binding itu sendiri.
snippets:
- title: Pertanyaan yang sama dalam bentuk ringkas
  lang: json
  code: |
    "Amount_by_Stage_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["sum", "Amount"]],
        "groups": ["StageName"]
      }
    }
- title: Dan sebagai SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = limit q 2000;
---
Sebelum mem-bind sebuah query, lihat tipenya di JSON. Tipe itu memberi tahu bentuk nilai yang harus diberikan.

- **aggregateflex** adalah yang Anda dapat dengan klik. Measure, group, dan filter menjadi properti terpisah. Orang menyebutnya compact form.
- **grain** adalah tipe lama untuk tabel baris satuan. Masih ada di dashboard lama.
- **saql** menyimpan seluruh query sebagai satu baris teks.
- **staticflex** adalah query kustom. Anda mengetik nilainya sendiri, sering untuk toggle. Dulu disebut static step.
- **soql** membaca objek Salesforce langsung, dengan akses orang yang sedang melihat.
- **apex** memanggil class Apex Anda sendiri.

Contoh terakhir meminta satu record dari objek User, yaitu orang yang login. Binding lalu bisa menampilkan namanya.

Kalau Anda menyalin binding dari query ringkas ke query SAQL, sering gagal, karena yang satu mengharapkan list dan yang lain mengharapkan teks.
