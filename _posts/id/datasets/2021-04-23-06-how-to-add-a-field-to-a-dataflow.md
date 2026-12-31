---
title: Tambahkan field yang kurang ke dataset buatan dataflow
nav: Tambah field yang terlupa
description: Ada field terlupa di dataset builder? Edit node digest di dataflow, teruskan field ke node register, lalu perbarui dan jalankan lagi.
lang: id
section: datasets
number: 6
slug: how-to-add-a-field-to-a-dataflow
icon: circle-plus
permalink: "/id/datasets/how-to-add-a-field-to-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1309.0
end: 1442.2
moments:
- at: 1309
  label: Apa yang berjalan saat Anda membuatnya
- at: 1369
  label: Tambahkan field yang terlupa
- at: 1385
  label: Teruskan field dan jalankan lagi
questions:
- q: Anda menambahkan field ke node digest di dataflow tetapi field itu tidak ada di dataset. Mengapa?
  a: Perubahan tidak diteruskan ke node berikutnya, atau dataflow belum diperbarui dan dijalankan lagi. Dataset baru berubah setelah run yang berhasil.
- q: Anda membuat dataset di builder pada dataflow yang dipakai bersama. Apa yang berjalan?
  a: Seluruh dataflow, bukan hanya node baru Anda. Bisa lebih lama dari perkiraan, jadi Anda mungkin lebih memilih dataflow sendiri saat menguji.
---
Dataset builder tidak bisa membawa Anda kembali ke layar field-nya. Untuk menambah field nanti, Anda mengedit dataflow yang ditulisnya.

1. Buka dataflow dan cari node digest yang membaca objek tersebut, misalnya Account.
2. Buka **Select Fields**, centang field yang kurang, dan simpan.
3. Saat ditanya apakah field akan diteruskan (propagate), setujui. Field itu lalu sampai ke node register di ujung.
4. Perbarui dataflow.
5. Jalankan lagi. Dataset baru berubah setelah run ini.

Untuk menemukan node Anda, cari nama node register Anda, lalu telusuri balik ke node digest-nya.

Ingat bahwa membuat dataset di builder akan memulai seluruh dataflow. Kalau dataflow itu dipakai bersama, semua isinya berjalan. Nanti Anda mungkin ingin punya dataflow sendiri untuk pengembangan dan pengujian.
