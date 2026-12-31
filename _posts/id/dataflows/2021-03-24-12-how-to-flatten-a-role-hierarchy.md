---
title: 'Flatten hierarki role: cara kerjanya'
description: Node flatten menulis setiap atasan di atas sebuah role ke satu field. Lihat bagaimana tabel induk-anak menjadi jalur, dan mengapa row-level security butuh itu.
lang: id
section: dataflows
number: 12
slug: how-to-flatten-a-role-hierarchy
nav: Flatten hierarki
icon: network
permalink: "/id/dataflows/how-to-flatten-a-role-hierarchy/"
video: RMf50gmKnng
start: 925.9
end: 1215.1
moments:
- at: 925
  label: Kapan Anda butuh flatten
- at: 976
  label: Hierarki kecil di atas kertas
- at: 1017
  label: Hierarki yang sama sebagai tabel
- at: 1046
  label: Apa yang ditambahkan flatten
- at: 1121
  label: Join jalurnya ke dataset Anda
- at: 1169
  label: Cara manajer melihat baris timnya
questions:
- q: Apa fungsi transformasi flatten?
  a: 'Ia membaca tabel node dan induk lalu memberi tiap node dua field baru: daftar multinilai berisi semua yang di atasnya, dan jalur yang sama sebagai teks.'
- q: Bagaimana membuat manajer bisa melihat record semua orang di bawahnya?
  a: Flatten hierarki role, join role ke pemilik tiap record, dan tulis security predicate yang memeriksa apakah role pengguna ada di daftar itu.
- q: Hierarki apa selain role yang bisa di-flatten?
  a: Apa pun yang punya field induk, seperti akun induk, product family, atau territory.
snippets:
- title: Flatten role pengguna
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath",
          "include_self_id": false
        }
      }
    }
links:
- title: 'Salesforce Ben: gambaran transformasi dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Di Salesforce, tiap role hanya mengenal induk langsungnya. Tabel menyebut Z melapor ke V, dan V ke M, tetapi tidak ada baris yang menyebut Z juga di bawah M.

Flatten menaiki tangga itu dan menulis seluruh jalur dalam satu baris. Untuk Z hasilnya "V, M". Untuk role di puncak tidak ada siapa pun di atasnya.

Ini jadi berguna saat Anda join ke data:

1. Baca dan flatten role pengguna.
2. Join hasilnya ke pengguna berdasarkan role.
3. Join pengguna ke opportunity berdasarkan pemilik.

Sekarang setiap opportunity membawa daftar role di atas pemiliknya. M mungkin tidak punya deal sama sekali, tetapi role M ada di tiap baris milik tim, jadi aturan keamanan bisa membiarkan M melihatnya.

Satu pengaturan sering membingungkan. Secara default, daftarnya hanya berisi role di atas, bukan role itu sendiri. Nyalakan **Include self ID** kalau Anda butuh keduanya, atau tambahkan pemilik record ke aturan keamanan.
