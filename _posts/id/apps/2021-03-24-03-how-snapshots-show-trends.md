---
title: Snapshot data untuk melihat tren dari waktu ke waktu
nav: Snapshot untuk tren
description: Salesforce umumnya menyimpan keadaan record hari ini. Simpan salinan bertanggal tiap hari atau minggu dan Anda bisa menunjukkan perubahan pipeline.
lang: id
section: apps
number: 3
slug: how-snapshots-show-trends
icon: camera
permalink: "/id/apps/how-snapshots-show-trends/"
video: VpHRUao0AF0
start: 311.8
end: 380.2
moments:
- at: 311
  label: Coba sendiri app-nya
- at: 326
  label: Apa yang dilakukan snapshot
- at: 340
  label: Snapshot dataset atau objek
questions:
- q: Mengapa Anda butuh snapshot untuk melaporkan tren pipeline?
  a: Record opportunity hanya menyimpan amount dan stage saat ini. Salinan bertanggal dari tiap hari atau minggu memungkinkan Anda membandingkan dulu dan sekarang, bahkan untuk field tanpa history tracking.
- q: Bagaimana membuat snapshot tanpa template?
  a: Pakai recipe yang membaca baris saat ini, menambahkan tanggal run, menggabungkannya dengan baris yang tersimpan sebelumnya, dan menulis kembali ke dataset yang sama. Jadwalkan harian atau mingguan.
- q: Apa risiko utama snapshot harian?
  a: Pertumbuhan baris. 50.000 deal terbuka yang disalin tiap hari melewati 18 juta baris dalam setahun. Salin hanya baris dan field yang perlu, pilih mingguan kalau cukup, dan hapus tanggal lama.
---
Minta pipeline bulan lalu dari Salesforce dan Anda punya masalah. Opportunity menampilkan amount dan stage hari ini, dan nilai kemarin sebagian besar sudah hilang.

Snapshot mengatasinya. Anda menyimpan salinan baris sesuai jadwal, masing-masing dengan tanggalnya. Setelah beberapa minggu Anda bisa membandingkan dua tanggal mana pun dan menarik garis di antaranya.

Video menunjukkan template untuk ini, Snapshot Analytics. Ia bisa menyalin dataset yang sudah ada, atau mulai dari objek Salesforce dan menyertakan objek terkait sampai tiga tingkat. Kalau org Anda tidak menyediakannya, recipe terjadwal yang menambahkan data ke datasetnya sendiri melakukan pekerjaan yang sama.

Mulai lebih awal. Snapshot tidak bisa memulihkan masa lalu, jadi riwayat baru mulai pada hari Anda menyalakannya.

Lalu jaga agar tetap kecil. Setiap run menambah baris, jadi pilih deal yang terbuka dan beberapa field saja. Dan selalu filter chart ke satu tanggal, kalau tidak Anda menjumlahkan deal yang sama sekali untuk tiap salinan.
