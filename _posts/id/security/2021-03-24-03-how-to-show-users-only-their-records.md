---
title: 'Security predicate: pengguna hanya lihat miliknya'
nav: Hanya record sendiri
description: Security predicate adalah filter yang berjalan di tiap query. Bandingkan Id pemilik dengan pengguna yang login dan tiap orang hanya melihat barisnya.
lang: id
section: security
number: 3
slug: how-to-show-users-only-their-records
icon: user-lock
permalink: "/id/security/how-to-show-users-only-their-records/"
video: bMAmFPI1qLY
start: 280.2
end: 397.7
moments:
- at: 280
  label: Di mana predicate berada
- at: 301
  label: Belajar dari app sales
- at: 326
  label: Filter tetap
- at: 338
  label: Hanya record milik Anda
- at: 367
  label: Siapa melihat baris mana
questions:
- q: Bagaimana security predicate menentukan baris yang didapat pengguna?
  a: Ia filter yang disimpan di dataset dan ditambahkan ke setiap query. Sebuah baris dikembalikan hanya kalau kondisinya benar untuk pengguna yang meminta.
- q: Anda mengubah predicate di dataflow, tetapi tidak ada yang berubah di dataset. Mengapa?
  a: Predicate di job hanya dipakai saat dataset pertama kali dibuat. Setelah itu Anda harus mengeditnya di dataset langsung.
snippets:
- title: Hanya pemilik yang melihat barisnya
  lang: text
  code: '''OwnerId'' == "$User.Id"

    '
- title: 'Filter tetap: semua orang melihat satu negara'
  lang: text
  code: '''BillingCountry'' == "Hungary"

    '
links:
- title: 'Salesforce: panduan keamanan Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Security predicate adalah filter pada dataset yang tidak bisa dimatikan siapa pun. Setiap lens dan dashboard yang membaca dataset terkena filter itu.

Untuk melihat atau mengubahnya, edit dataset dan cari field security predicate. Kalau Anda punya app Sales Analytics, buka salah satu datasetnya. Di dalamnya ada contoh yang berfungsi dan bisa dipelajari.

Ada dua jenis sederhana:

- **Filter tetap.** Semua orang hanya melihat baris tertentu, misalnya satu negara. Ini jarang.
- **Kepemilikan record.** `OwnerId` pada baris dibandingkan dengan Id orang yang login. Kalau Anda punya dua opportunity, Anda melihat dua, dan kalau tidak punya, tidak melihat apa pun.

Nilai `$User.Id` diisi untuk tiap pengguna saat query berjalan, jadi satu baris berlaku untuk semua orang.

Satu jebakan: kalau dataset sudah ada, predicate baru di recipe atau dataflow tidak berefek. Ubah di dataset, dan di job juga.
