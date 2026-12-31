---
title: Security predicate dengan hierarki role
nav: Hierarki role
description: Biarkan manajer melihat record semua orang di bawahnya. Langkah flatten mendaftar semua role di atas tiap pemilik, dan predicate mencari role Anda.
lang: id
section: security
number: 4
slug: how-to-follow-the-role-hierarchy
icon: network
permalink: "/id/security/how-to-follow-the-role-hierarchy/"
video: bMAmFPI1qLY
start: 398.6
end: 481.8
moments:
- at: 398
  label: Role Anda ada di jalurnya
- at: 424
  label: Yang dilihat sales
- at: 436
  label: Yang dilihat manajer
- at: 462
  label: Yang dilihat role puncak
questions:
- q: Bagaimana membuat manajer melihat opportunity seluruh timnya di dataset?
  a: Flatten objek UserRole supaya tiap pemilik punya daftar semua role di atasnya, tambahkan ke dataset, dan bandingkan daftar itu dengan $User.UserRoleId di predicate.
- q: Di dataflow, untuk apa flatten?
  a: Untuk hierarki, seperti role. Ia menaiki tingkatan dan menyimpan semua induk tiap record, sebagai field multinilai untuk filter dan sebagai jalur yang bisa dibaca.
snippets:
- title: Record sendiri, atau record role di bawah Anda
  lang: text
  code: '''Owner.Role.Roles'' == "$User.UserRoleId" || ''OwnerId'' == "$User.Id"

    '
- title: Flatten hierarki role di dataflow
  lang: json
  code: |
    "Flatten_UserRole": {
      "action": "flatten",
      "parameters": {
        "source": "Extract_UserRole",
        "self_field": "Id",
        "parent_field": "ParentRoleId",
        "multi_field": "Roles",
        "path_field": "RolePath"
      }
    }
links:
- title: 'Salesforce: panduan keamanan Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Manajer seharusnya melihat record sendiri dan milik semua orang di bawahnya. Pemeriksaan pemilik saja tidak bisa, karena baris hanya tahu pemiliknya, bukan manajer pemiliknya.

Jadi dataset butuh satu field lagi: daftar semua role di atas pemilik. Langkah **flatten** membuatnya dari hierarki role Salesforce, dan job menambahkannya ke tiap baris lewat pemilik.

Predicate lalu punya dua kondisi dengan "or" di antaranya:

- baris itu milik saya, atau
- role saya ada di daftar role di atas pemilik.

Ambil tim kecil: Zoe melapor ke Victor dan Victor ke Maria. Zoe hanya melihat deal-nya sendiri. Victor melihat miliknya dan milik Zoe. Maria tidak punya apa pun dan tetap melihat semuanya, karena role-nya di atas setiap pemilik.

Pertahankan kondisi pertama. Tanpanya sales bisa tidak melihat deal-nya sendiri.
