---
title: Tampilkan data Salesforce live dengan step SOQL
nav: Data live dengan SOQL
description: Step SOQL membaca Salesforce langsung, jadi dashboard bisa menampilkan case hari ini sebelum job data berikutnya. Pakai untuk satu atau dua angka saja.
lang: id
section: technical-terms
number: 5
slug: how-to-show-live-salesforce-data
icon: zap
permalink: "/id/technical-terms/how-to-show-live-salesforce-data/"
video: gIba679YfL0
start: 437.6
end: 506.2
moments:
- at: 437
  label: Mengapa angka dataset bisa lama
- at: 456
  label: Query Salesforce langsung
- at: 480
  label: Perhatikan performa
questions:
- q: Dashboard harus menampilkan case yang dibuat dalam satu jam terakhir. Dataset diperbarui malam hari. Apa saran Anda?
  a: Tambahkan step SOQL untuk satu angka itu, supaya membaca Salesforce langsung. Sisanya tetap di dataset, karena banyak step SOQL memperlambat dashboard.
- q: Bagaimana perilaku step SOQL terhadap faceting?
  a: Ia tidak mendukungnya. Kalau klik di tempat lain harus memfilter hasilnya, Anda harus meneruskan pilihan lewat binding.
snippets:
- title: Hitung case yang dibuka hari ini
  lang: json
  code: |
    "CasesToday": {
      "type": "soql",
      "query": "SELECT count(Id) total FROM Case WHERE CreatedDate = TODAY",
      "strings": [],
      "numbers": ["total"],
      "groups": [],
      "selectMode": "none"
    }
links:
- title: 'Salesforce Developers: tipe step soql'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-soql.html
---
Dataset adalah salinan. Kalau job terakhir berjalan tengah malam, case yang dibuka pagi ini tidak ada di dalamnya. Untuk sebagian besar chart itu tidak masalah. Untuk angka seperti "case yang dibuka hari ini untuk akun ini", jadi masalah.

**Step SOQL** mengatasinya. Ia melewati dataset dan bertanya langsung ke Salesforce setiap kali dashboard dimuat. Query-nya ditulis dalam SOQL, bahasa yang sama dengan yang dipakai developer Salesforce, dan diletakkan di dashboard JSON.

Ketahui tiga hal sebelum memakainya:

- Setiap field di query juga harus didaftarkan sebagai string, angka, atau group.
- Viewer butuh akses ke objek dan field-nya, dan hanya mendapat record yang diizinkan Salesforce untuk dilihat.
- Ia tidak ikut faceting dengan chart lain.

Ia juga menambah beban ke sistem live dan lebih lambat daripada query dataset. Satu atau dua per dashboard masih wajar. Kalau sebagian besar chart Anda butuh data live, laporan Salesforce mungkin alat yang lebih tepat.
