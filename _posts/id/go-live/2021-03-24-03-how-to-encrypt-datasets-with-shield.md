---
title: Enkripsi dataset dengan Shield
nav: Enkripsi dengan Shield
description: Dataset bisa dienkripsi saat disimpan kalau perusahaan punya Salesforce Shield. Kuncinya tersendiri, dan kunci lama disimpan untuk membaca dataset lama.
lang: id
section: go-live
number: 3
slug: how-to-encrypt-datasets-with-shield
icon: lock
permalink: "/id/go-live/how-to-encrypt-datasets-with-shield/"
video: "-_XMAbPTbW4"
start: 209.7
end: 260.8
moments:
- at: 209
  label: Anda butuh Shield
- at: 231
  label: Kunci terpisah untuk dataset
- at: 245
  label: Apa yang terjadi saat kunci diganti
questions:
- q: Apakah enkripsi Shield mengatur baris mana yang dilihat pengguna?
  a: Tidak. Ia melindungi data tersimpan dari orang yang mendapatkan filenya. Apa yang dilihat pengguna tetap ditentukan izin, pembagian app, dan security predicate.
- q: Apa yang terjadi pada dataset lama saat Anda membuat kunci enkripsi baru?
  a: Kunci lama diarsipkan, tidak dihapus, jadi dataset yang dienkripsi dengannya tetap bisa dibaca. Data baru dienkripsi dengan kunci baru.
links:
- title: 'Trailhead: mulai dengan Shield Platform Encryption'
  url: https://trailhead.salesforce.com/content/learn/modules/spe_admins/spe_admins_get_started
---
Sebagian perusahaan, misalnya bank dan rumah sakit, harus mengenkripsi data tersimpan dengan kunci yang mereka kendalikan. CRM Analytics mendukung ini untuk dataset lewat **Shield Platform Encryption**, produk berbayar Salesforce.

Dengan Shield Anda membuat kunci untuk Analytics di Setup. Kunci ini terpisah dari kunci untuk field Salesforce biasa, jadi menyalakan satu tidak menyalakan yang lain.

Anda bisa mengganti kunci nanti. Misalkan sepuluh dataset ditulis dengan kunci lama. Kunci itu tetap di arsip, jadi kesepuluhnya masih bisa dibuka. Data yang ditulis setelah penggantian memakai yang baru. Jangan pernah menghancurkan kunci lama selama ada dataset yang masih membutuhkannya, karena tanpa kunci data itu tidak bisa dibaca.

Jangan campur adukkan enkripsi dan akses. Enkripsi melindungi file di penyimpanan. Pengguna yang boleh membuka dataset melihat nilai normal yang bisa dibaca. Untuk menyembunyikan baris dari pengguna, Anda tetap butuh sharing atau security predicate.
