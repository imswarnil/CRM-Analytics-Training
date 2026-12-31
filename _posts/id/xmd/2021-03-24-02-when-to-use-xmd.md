---
title: 'XMD dalam praktik: compare table dan migrasi'
nav: Format dan memindahkannya
description: Mengapa format di XMD bisa tidak sampai ke compare table, dan cara membawa label, warna, serta format saat memindahkan dataset ke org lain.
lang: id
section: xmd
number: 2
slug: when-to-use-xmd
icon: file-up
permalink: "/id/xmd/when-to-use-xmd/"
video: JVyC97f0FKE
start: 61.9
end: 121.9
moments:
- at: 61
  label: Format yang diabaikan
- at: 82
  label: Compare table yang menang
- at: 94
  label: Bawa filenya ke org baru
- at: 106
  label: Periksa catatan rilis
questions:
- q: Anda mengatur format persen di XMD tetapi compare table menampilkan hal lain. Mengapa?
  a: Kolom di compare table punya format sendiri, dan itu yang dipakai. Ubah di compare table.
- q: Label dan warna hilang setelah Anda men-deploy aset dataset ke produksi. Apa yang Anda lakukan?
  a: Unduh XMD dataset sumber dan unggah ke dataset di produksi, atau atur lewat API. Periksa lagi setelah run dataflow berikutnya.
- q: Mengapa Metadata API bisa mengembalikan file XMD kosong?
  a: Karena XMD diubah di UI atau lewat REST API. Retrieve hanya mengembalikan isinya kalau file terakhir di-deploy dengan Metadata API.
links:
- title: 'Salesforce Developers: pertimbangan packaging untuk XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
Dua kasus saat XMD mengejutkan orang.

**Format yang tidak berefek.** Anda menambahkan kolom hasil hitungan seperti `POP` ke compare table, lalu mendefinisikan format untuk `POP` di XMD. Tabelnya tidak berubah. Kolom di compare table punya menu format sendiri, dan pilihan itu yang menang. Atur di sana. Pakai XMD untuk format yang berlaku di tempat lain.

**Dataset di org baru.** Baris tidak ikut di-deploy. Anda menjalankan recipe atau dataflow di sana, dan dataset bisa datang tanpa label dan warna Anda. Change set bisa membantu, tetapi periksa hasilnya:

1. Unduh XMD dari halaman edit dataset lama.
2. Unggah di halaman edit yang baru.
3. Buka chart dan lihat label, warna, dan format angka.

Nama field harus cocok di kedua dataset.

Jangan mengandalkan retrieve metadata sebagai backup. Kalau pengaturan dibuat di layar, file yang dikembalikan bisa kosong. Simpan salinannya.
