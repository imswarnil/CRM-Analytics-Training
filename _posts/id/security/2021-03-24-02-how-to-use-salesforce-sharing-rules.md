---
title: Pakai sharing rules Salesforce pada dataset
nav: Sharing inheritance
description: Sharing inheritance menerapkan sharing objek Salesforce ke dataset. Pelajari tempat menyalakannya, batasannya, dan mengapa perlu cadangan.
lang: id
section: security
number: 2
slug: how-to-use-salesforce-sharing-rules
icon: share-2
permalink: "/id/security/how-to-use-salesforce-sharing-rules/"
video: bMAmFPI1qLY
start: 134.7
end: 280.3
moments:
- at: 134
  label: Nyalakan di Setup
- at: 179
  label: Atur di dataset
- at: 209
  label: Kenali batasnya
- at: 236
  label: Coba sebelum predicate
- at: 249
  label: Pakai keduanya bersama
questions:
- q: Mengapa dataset dengan sharing inheritance masih butuh security predicate?
  a: Sharing tidak bisa diterapkan untuk pengguna yang punya akses ke record sangat banyak. Untuk mereka predicate yang memutuskan, dan nilai default "false" tidak menampilkan baris apa pun.
- q: Apa yang harus ada di dataset supaya sharing inheritance berfungsi?
  a: Id dari objek yang sharing-nya diikuti, misalnya Id opportunity kalau Opportunity adalah sharing source.
links:
- title: 'Salesforce: panduan keamanan Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Admin Salesforce Anda sudah menentukan siapa boleh melihat opportunity mana. Sharing inheritance membuat dataset mengikuti aturan itu, jadi Anda tidak perlu menulisnya lagi.

Anda menyalakannya di dua tempat:

1. Di Setup, buka **Analytics**, lalu **Settings**, dan pilih **Inherit sharing from Salesforce**. Di org baru sudah menyala.
2. Edit dataset dan pilih **sharing source**, misalnya Opportunity. Id objek itu harus ada di dataset.

Kalau memakai data sync, nyalakan juga sharing untuk objek itu di **Connect**.

Tidak cocok untuk semua kasus. Hanya sebagian objek yang didukung, dan pengguna yang bisa melihat record sangat banyak tidak tercakup. Video menyebut sekitar 3.000 baris, jadi periksa batas terbaru. Job juga sedikit lebih lama.

Untuk pengguna yang tidak tercakup, security predicate mengambil alih. Default-nya dengan sharing adalah `false`, artinya tidak ada baris. Jadi manajer bisa melihat dashboard kosong sementara timnya melihat data. Tulis predicate sungguhan untuk mereka.
