---
title: Membangun di produksi dan menyimpan backup
nav: Bangun di produksi
description: Anda bisa membuat dashboard CRM Analytics di produksi asalkan memakai app dan job data terpisah. Simpan juga salinan file JSON Anda.
lang: id
section: go-live
number: 2
slug: how-to-build-in-production-safely
icon: archive
permalink: "/id/go-live/how-to-build-in-production-safely/"
video: "-_XMAbPTbW4"
start: 124.1
end: 209.6
moments:
- at: 124
  label: Amankah membangun di produksi?
- at: 141
  label: Pakai app terpisah
- at: 170
  label: Backup file JSON
- at: 199
  label: Simpan versi
questions:
- q: Bisakah Anda mengembangkan dashboard CRM Analytics langsung di produksi?
  a: Bisa, kalau aturan perusahaan mengizinkan. Dashboard hanya membaca data, jadi app pribadi dan recipe terpisah menjauhkan pekerjaan Anda dari pengguna sampai siap.
- q: Bagaimana mendapatkan kembali versi dashboard yang lebih lama?
  a: CRM Analytics menyimpan versi sebelumnya dari dashboard, lens, recipe, dan dataflow, sampai 20 untuk masing-masing. Anda bisa memulihkannya lewat riwayat versi, REST API, atau Salesforce CLI.
links:
- title: 'Salesforce Developers: backup dan restore dengan History API'
  url: https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-asset-history.html
---
Untuk kode Apex jawabannya selalu "bangun di sandbox". Analitik berbeda, karena dashboard membaca data dan tidak mengubahnya. Banyak tim membangun di produksi, tempat datanya nyata dan lengkap.

Aman dengan dua syarat:

- Bekerja di **app terpisah** yang hanya bisa dibuka para pembuat.
- Pakai **recipe atau dataflow terpisah**, supaya kesalahan tidak merusak dataset yang dipakai orang.

Saat dashboard siap, pindahkan ke app bersama. Kalau perusahaan Anda punya aturan rilis ketat, pakai sandbox dan deploy.

**Backup.** Saat video direkam, sarannya adalah mengunduh file dataflow dan menyimpan dashboard dengan nama baru. Sekarang CRM Analytics menyimpan sampai 20 versi sebelumnya dari tiap dashboard, lens, recipe, dan dataflow. Riwayat itu ikut terhapus bersama asetnya, dan tidak mencakup XMD dataset.

Jadi kebiasaan lama tetap berguna. Unduh JSON sebelum perubahan besar dan simpan di luar org.
