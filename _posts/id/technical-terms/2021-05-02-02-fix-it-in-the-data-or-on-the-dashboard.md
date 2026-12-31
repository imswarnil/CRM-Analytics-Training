---
title: Perbaiki di data atau di dashboard?
nav: Lapisan data atau dashboard
description: Perhitungan bisa berada di recipe atau di satu dashboard. Taruh di data kalau banyak dashboard membutuhkannya, dan di dashboard kalau sekali pakai.
lang: id
section: technical-terms
number: 2
slug: fix-it-in-the-data-or-on-the-dashboard
icon: scale
permalink: "/id/technical-terms/fix-it-in-the-data-or-on-the-dashboard/"
video: gIba679YfL0
start: 138.4
end: 220.7
moments:
- at: 138
  label: Dua tempat menyelesaikan masalah
- at: 150
  label: Selesaikan di data
- at: 178
  label: Selesaikan di dashboard
- at: 194
  label: Biayanya di kemudian hari
questions:
- q: Kapan Anda menghitung sebuah field di recipe, bukan di query dashboard?
  a: Saat lebih dari satu dashboard membutuhkannya, atau saat lambat dihitung. Ia lalu dihitung sekali per run dan artinya sama di mana pun.
- q: Apa risiko menyimpan logika bisnis di query dashboard?
  a: Tiap dashboard punya salinannya sendiri. Saat aturan berubah, orang harus mencari dan mengubah semua salinan, dan biasanya ada yang terlupa.
---
Sebagian besar masalah analitik bisa diselesaikan di dua tempat.

**Di data.** Recipe atau dataflow menggabungkan objek dan menghitung field baru sebelum ada yang membuka dashboard. Dataset datang hampir siap, jadi membuat chart di atasnya mudah.

**Di dashboard.** Di sini Anda bisa menghubungkan dua dataset, menulis query sendiri dalam SAQL, atau memakai binding di dashboard JSON.

Cara dashboard sering lebih cepat untuk versi pertama. Anda tidak butuh akses ke job data dan tidak perlu run baru. Harganya datang belakangan: dashboard kedua yang butuh angka sama butuh pekerjaan yang sama, begitu juga yang ketiga.

Aturan sederhana: kalau logikanya definisi bisnis, seperti "pelanggan aktif", taruh di data. Kalau hanya soal perilaku satu layar, taruh di dashboard.

Tim Anda juga berpengaruh. Spesialis data dan desainer dashboard akan memilih berbeda, dan keduanya bisa berhasil asalkan kalian sepakat pada satu.
