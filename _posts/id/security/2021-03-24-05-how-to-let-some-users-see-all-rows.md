---
title: Biarkan sebagian pengguna melihat semua baris
nav: Pengguna yang lihat semua
description: 'Beri sepuluh orang akses penuh tanpa mengubah role: satu field di pengguna, satu field konstan di dataset, dan satu baris tambahan di predicate.'
lang: id
section: security
number: 5
slug: how-to-let-some-users-see-all-rows
icon: scan-eye
permalink: "/id/security/how-to-let-some-users-see-all-rows/"
video: bMAmFPI1qLY
start: 477.1
end: 603.8
moments:
- at: 477
  label: Siapa yang perlu melihat semuanya
- at: 501
  label: Tambahkan field ke objek User
- at: 537
  label: Atur untuk sepuluh orang
- at: 549
  label: Tambahkan nilai sama ke tiap baris
questions:
- q: Seorang analis di posisi rendah hierarki role harus melihat semua baris. Bagaimana tanpa role baru?
  a: Tambahkan field di User untuk menandai orang seperti itu, field konstan bernilai sama di tiap baris, dan "or" di predicate yang membandingkan keduanya.
- q: Predicate memakai field kustom di User dan query sekarang gagal. Apa yang diperiksa?
  a: Analytics Cloud Security User butuh akses baca ke field itu, karena CRM Analytics membacanya dengan pengguna tersebut.
snippets:
- title: Pemilik, hierarki role, atau akses penuh
  lang: text
  code: '''OwnerId'' == "$User.Id" || ''Owner.Role.Roles'' == "$User.UserRoleId" || ''SeeAll'' == "$User.See_All_Data__c"

    '
---
Di kebanyakan perusahaan ada beberapa orang yang harus melihat semuanya walaupun tidak di puncak: analis operasional, partner keuangan, admin. Jangan pindahkan mereka di hierarki role demi itu. Pakai flag.

1. Tambahkan field ke objek **User**, misalnya `See_All_Data__c`.
2. Atur ke `Yes` untuk sepuluh orang itu dan biarkan kosong untuk sisanya.
3. Di recipe atau dataflow, tambahkan field `SeeAll` bernilai `Yes` ke **setiap** baris.
4. Tambahkan kondisi ketiga di predicate: `SeeAll` pada baris sama dengan `See_All_Data__c` pengguna.

Setiap baris berkata Yes. Untuk sepuluh orang itu kondisinya benar di tiap baris, jadi mereka melihat semuanya. Untuk yang lain salah, dan kondisi pemilik serta role menentukan seperti sebelumnya.

Beri Security User akses baca ke field baru itu, atau predicate tidak bisa membacanya.

Setelah mengubah flag, orangnya harus logout lalu login lagi. Nilainya dibaca sekali per sesi.
