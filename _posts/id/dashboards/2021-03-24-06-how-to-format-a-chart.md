---
title: 'Format chart: tema, judul, dan reference line'
nav: Tema dan garis target
description: 'Buat bar chart mudah dibaca: samakan tema dengan latar, buang judul dan legenda yang tidak perlu, dan tambahkan garis merah untuk target.'
lang: id
section: dashboards
number: 6
slug: how-to-format-a-chart
icon: paintbrush
permalink: "/id/dashboards/how-to-format-a-chart/"
video: pBkGxhKw5p4
start: 1006.3
end: 1150.2
moments:
- at: 1006
  label: Beri chart sebuah judul
- at: 1025
  label: Hapus judul sumbu dan legenda
- at: 1053
  label: Tema dan latar harus serasi
- at: 1097
  label: Tambahkan reference line
- at: 1129
  label: Ganti nama measure di sumbu
questions:
- q: Bagaimana menampilkan target penjualan di bar chart?
  a: Tambahkan reference line di sumbu measure, dengan nilai, label, dan warna. Binding bisa membuat nilainya berubah mengikuti pilihan.
- q: Anda mengatur latar gelap dan labelnya hilang. Apa yang terjadi?
  a: Chart masih memakai tema terang, jadi teksnya gelap. Pilih tema gelap, atau latar terang.
links:
- title: 'Trailhead: membuat widget dashboard interaktif'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Chart baru menampilkan lebih dari yang orang butuhkan. Rapikan di properti widget.

- **Judul.** Tulis apa yang ditampilkan chart, misalnya "Amount by opportunity".
- **Judul sumbu Y.** Sembunyikan kalau judul chart sudah menyebutkannya.
- **Legenda.** Sembunyikan kalau hanya ada satu measure.
- **Label measure.** Ubah "Sum of Amount" di sumbu menjadi kata yang dipakai pengguna, misalnya "Opportunity amount".

**Tema dan latar** adalah dua pengaturan yang berpasangan. Latar adalah warna di belakang widget. Tema mengatur warna teks dan bar. Kalau Anda membuat latar gelap tetapi tema tetap terang, labelnya hampir tidak terbaca. Ubah keduanya.

**Reference line** mengubah daftar bar menjadi jawaban. Di pengaturan sumbu x, tambahkan satu di 5 juta, beri nama "Goal", dan warnai merah. Semua orang langsung melihat deal mana yang melewatinya.

Ingat bahwa garis itu angka tetap. Kalau target berubah, harus ada yang memperbaruinya.
