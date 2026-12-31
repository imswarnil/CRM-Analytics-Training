---
title: Jalankan data sync sekali sebelum latihan Einstein pertama
nav: Jalankan data sync sekali
description: Di org latihan, jalankan data sync sekali di Data Manager agar objek Daily Sales punya data di CRM Analytics sebelum Anda membuat dataset darinya.
lang: id
section: stories
number: 1
slug: how-to-run-data-sync-once
icon: refresh-cw
permalink: "/id/stories/how-to-run-data-sync-once/"
video: yys0c9zPyj4
start: 86.1
end: 181.0
moments:
- at: 86
  label: Langkah untuk org latihan
- at: 104
  label: Login dan buka Analytics Studio
- at: 123
  label: Buka Data Manager
- at: 140
  label: Periksa objek Daily Sales
- at: 154
  label: Jalankan sync sekarang
questions:
- q: Apa yang dilakukan data sync di CRM Analytics?
  a: Ia menyalin data dari objek Salesforce ke CRM Analytics. Recipe dan dataflow lalu bisa memakai salinan hasil sync itu.
- q: Sebuah objek ada di koneksi tetapi tidak punya data di CRM Analytics. Apa yang Anda periksa?
  a: Periksa apakah sync pernah dijalankan untuknya. Kalau belum, jalankan koneksinya dan tunggu sampai job selesai.
---
Langkah ini penting di org latihan yang baru. Objek kustom **Daily Sales** dan record-nya sudah ada, tetapi CRM Analytics mungkin belum menyalinnya.

1. Login di login.salesforce.com dengan user org latihan Anda.
2. Buka Analytics Studio dan masuk ke **Data Manager**.
3. Lihat koneksinya dan cari objek Daily Sales. Periksa apakah sudah pernah dijalankan.
4. Kalau belum, jalankan seluruh koneksi sekarang. Ini men-sync semua objek di dalamnya.

Untuk latihan ini Anda cukup melakukannya sekali, dan hanya kalau belum menjalankannya untuk latihan sebelumnya, seperti dashboard atau dataset. Sync bisa berjalan di latar belakang sementara Anda melihat record di Salesforce.

Kalau dilewati, objek itu bisa terlihat kosong saat Anda membangun dataset. Tampilan layar sudah berubah sejak 2021, jadi nama-nama di Data Manager mungkin sedikit berbeda.
