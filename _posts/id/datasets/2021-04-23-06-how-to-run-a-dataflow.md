---
title: Jalankan dataflow dan perbaiki run pertama yang gagal
nav: Jalankan dan perbaiki dataflow
description: Pantau job dataflow di Data Manager, tambahkan field yang terlupa, dan perbaiki error run pertama saat objek hasil sync masih kosong.
lang: id
section: datasets
number: 6
slug: how-to-run-a-dataflow
icon: circle-play
permalink: "/id/datasets/how-to-run-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1309
end: 1697
moments:
- at: 1309
  label: Apa yang berjalan saat Anda membuatnya
- at: 1369
  label: Tambahkan field yang terlupa
- at: 1435
  label: Pantau job-nya
- at: 1474
  label: Perbaiki error run pertama
- at: 1584
  label: Temukan dataset baru
- at: 1671
  label: Job mana yang jalan duluan
questions:
- q: Dataflow gagal karena sebuah objek belum di-sync. Apa yang Anda lakukan?
  a: Jalankan data sync untuk objek itu dari koneksinya di Data Manager, tunggu sampai selesai, lalu mulai dataflow lagi.
- q: Anda menambahkan field ke node digest di dataflow tetapi field itu tidak ada di dataset. Mengapa?
  a: Perubahan tidak diteruskan ke node berikutnya, atau dataflow belum diperbarui dan dijalankan lagi. Dataset baru berubah setelah run yang berhasil.
- q: Dalam urutan apa job sebaiknya dijadwalkan?
  a: Sync dulu, lalu recipe atau dataflow yang membangun dataset dasar, kemudian yang menggabungkan dataset tersebut.
---
Membuat dataset di builder akan memulai dataflow-nya. Seluruh dataflow berjalan, bukan hanya bagian Anda, jadi dataflow yang dipakai bersama bisa lebih lama dari perkiraan.

**Ada field yang terlupa?** Buka dataflow dan cari node yang membaca objek tersebut. Tambahkan field, simpan, dan setujui saat ditawari untuk meneruskan field ke node berikutnya. Lalu perbarui dataflow dan jalankan lagi. Melewatkan run terakhir inilah penyebab banyak field "hilang".

**Run pertama gagal?** Di org latihan baru, dataflow mungkin meminta objek yang belum pernah di-sync. Buka koneksinya di Data Manager, buka menunya, dan jalankan sync secara manual. (Di video, area ini disebut Connect.) Lalu mulai dataflow lagi.

Ikuti kedua job di monitor. Setelah berhasil, muat ulang Analytics Studio dan dataset-nya akan muncul.

Saat menjadwalkan semua ini, pikirkan urutannya: sync, lalu dataset dasar, lalu apa pun yang dibangun di atasnya. Job yang mulai terlalu cepat akan bekerja dengan baris kemarin.
