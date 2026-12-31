---
title: Jalankan dataflow dan perbaiki run pertama yang gagal
nav: Jalankan dan perbaiki dataflow
description: Pantau job dataflow di Data Manager, perbaiki error run pertama saat objek hasil sync masih kosong, dan jadwalkan sesuai urutan.
lang: id
section: datasets
number: 7
slug: how-to-run-a-dataflow
icon: circle-play
permalink: "/id/datasets/how-to-run-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1442.1
end: 1697.5
moments:
- at: 1442
  label: Pantau job-nya
- at: 1474
  label: Perbaiki error run pertama
- at: 1589
  label: Temukan dataset baru
- at: 1671
  label: Job mana yang jalan duluan
questions:
- q: Dataflow gagal karena sebuah objek belum di-sync. Apa yang Anda lakukan?
  a: Jalankan data sync untuk objek itu dari koneksinya di Data Manager, tunggu sampai selesai, lalu mulai dataflow lagi.
- q: Dalam urutan apa job sebaiknya dijadwalkan?
  a: Sync dulu, lalu recipe atau dataflow yang membangun dataset dasar, kemudian yang menggabungkan dataset tersebut.
---
Setelah Anda membuat dataset di builder, sebuah job dataflow membangunnya. Pantau job itu di monitor di Data Manager.

**Run pertama gagal?** Di org latihan baru, dataflow bawaan mungkin meminta objek yang belum pernah di-sync. Buka koneksinya di Data Manager, buka menunya, dan jalankan sync secara manual. (Di video, area ini disebut Connect.) Lalu mulai dataflow lagi.

Setelah berhasil, kembali ke Analytics Studio, muat ulang halaman atau cari namanya, dan dataset-nya akan muncul.

Dataset builder adalah awal yang bagus selagi Anda masih baru dengan produk ini. Ia menunjukkan hubungan antar objek, dan objek yang Anda pilih pertama ditentukan oleh isi dataset itu.

Saat menjadwalkan semua ini, pikirkan urutannya: sync, lalu dataset dasar, lalu apa pun yang dibangun di atasnya. Job yang mulai terlalu cepat akan bekerja dengan baris kemarin.
