---
title: 'Latih model: waktu run, bias, dan terlalu banyak kolom'
nav: Latih tanpa bias Anda
description: Hemat waktu dengan run awal insights only, biarkan alat memilih kolom agar opini Anda tidak ikut, dan ketahui cara menangani terlalu banyak kolom.
lang: id
section: deploy-predictions
number: 5
slug: how-to-train-the-model
icon: timer
permalink: "/id/deploy-predictions/how-to-train-the-model/"
video: yS1hQtdjGr4
start: 931.3
end: 1138.7
moments:
- at: 931
  label: 'Goal: lebih banyak barang, tak pernah di bawah nol'
- at: 954
  label: Apa yang dilacak dataset
- at: 1006
  label: Insights only untuk data besar
- at: 1057
  label: Run penuh lebih lama
- at: 1083
  label: Singkirkan opini Anda sendiri
- at: 1095
  label: Lebih dari 50 kolom
questions:
- q: Mengapa berisiko membuang kolom karena Anda merasa tidak penting?
  a: Opini Anda bukan bukti, dan Anda bisa menyembunyikan penyebab nyata. Biarkan kolomnya, lihat temuan model, lalu putuskan dengan metrik.
- q: Dataset Anda punya 200 kolom. Bagaimana memulainya?
  a: Pakai pemilihan otomatis untuk mendapat kumpulan kolom pertama. Lalu tinjau daftarnya dengan orang yang paham prosesnya, dan tukar kolom di tempat pilihannya tidak masuk akal.
---
Pengaturannya sama seperti sebelumnya: maksimalkan jumlah harian, dengan nilai nol atau lebih. Tiga tips menghemat waktu dan masalah.

**Mulai kecil saat datanya besar.** Run penuh bisa butuh beberapa menit sampai satu jam. Di run pertama Anda sering menemukan sesuatu yang harus diperbaiki, lalu menunggu lagi. Jadi pilih insights only, bersihkan kolom, dan lakukan run penuh nanti. Tampilan sudah berubah sejak 2021, tetapi uji pertama yang singkat tetap ide bagus.

**Jangan memilih kolom berdasarkan perasaan.** Anda mungkin yakin diskon tidak berpengaruh. Biarkan dan biar data yang menjawab. Keyakinan Anda sendiri juga bias.

**Perhatikan jumlah kolom.** Video menyebut maksimum 50; daftar batas Salesforce saat ini hanya memberi minimum 3. Kalau Anda memilih manual dari 200 kolom, Anda harus mengurangi daftarnya sendiri sebelum bisa berjalan. Dengan opsi otomatis alat membuat pilihan pertama, dan Anda mengoreksinya sesudahnya.

Seseorang dari bisnis tetap sebaiknya membaca daftar akhirnya.
