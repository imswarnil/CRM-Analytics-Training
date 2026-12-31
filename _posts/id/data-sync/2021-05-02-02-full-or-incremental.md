---
title: 'Full atau incremental data sync: pilih yang mana?'
nav: Full atau incremental
description: Incremental sync hanya membaca record yang berubah dan cepat, tetapi bisa melewatkan penghapusan dan perubahan formula. Jalankan full sync sesekali.
lang: id
section: data-sync
number: 2
slug: full-or-incremental
icon: history
permalink: "/id/data-sync/full-or-incremental/"
video: Dll-NX8n5ys
start: 122.3
end: 195.6
moments:
- at: 122
  label: Lebih banyak dataflow dan konektor
- at: 136
  label: Batas 100 objek
- at: 157
  label: Mengapa full sync tetap perlu
questions:
- q: Opportunity yang sudah dihapus masih muncul di dashboard meskipun sync berjalan tiap jam. Mengapa?
  a: Objek itu kemungkinan memakai incremental sync, yang mencari record yang berubah dan bisa melewatkan penghapusan. Jalankan full sync, lalu recipe atau dataflow.
- q: Mengapa field formula bisa usang setelah incremental sync?
  a: Saat hasil formula berubah karena record lain, tanggal terakhir diubah pada record ini tetap sama. Incremental sync tidak melihat perubahan dan melewatinya.
---
Sync punya dua cara utama berjalan untuk tiap objek.

**Full** membaca ulang setiap record. Lebih lambat dan selalu benar.

**Incremental** hanya membaca record yang berubah sejak run terakhir. Cepat dan pilihan bagus untuk objek Salesforce besar yang di-sync berkali-kali sehari.

Kelemahan incremental sync adalah apa yang tidak bisa dilihatnya. Ia melihat tanggal diubah pada record. Record yang dihapus bisa tetap ada di salinan Anda, dan nilai yang berubah tanpa menyentuh tanggal itu, misalnya formula, dilewati. Dashboard lalu menampilkan angka yang tidak lagi cocok dengan Salesforce, dan tidak ada job yang melaporkan error.

Obatnya mudah: jalankan full sync sesekali, misalnya setiap akhir pekan. Ada juga opsi periodic full untuk objek Salesforce yang menggabungkan keduanya.

Dua hal lagi untuk perencanaan. Anda bisa sync sampai 100 objek, gabungan Salesforce dan sumber lain. Dan sync punya jadwal sendiri, terpisah dari recipe dan dataflow Anda.
