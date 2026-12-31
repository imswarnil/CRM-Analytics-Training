---
title: Buat gambar di dashboard bisa diklik
nav: Logo atau gambar berlink
description: Link tak terlihat di atas gambar bekerja seperti tombol. Buat dengan latar container, lalu uji bahwa pilihan pengguna sampai ke target.
lang: id
section: dashboards
number: 19
slug: how-to-make-an-image-clickable
icon: image-play
permalink: "/id/dashboards/how-to-make-an-image-clickable/"
video: 947dd51bXE4
start: 1417.9
end: 1584.2
moments:
- at: 1417
  label: Gambar yang berfungsi sebagai link
- at: 1430
  label: Masukkan gambar ke container
- at: 1442
  label: Taruh link di atasnya
- at: 1468
  label: Buat link tak terlihat
- at: 1496
  label: Uji di pratinjau
- at: 1549
  label: Periksa apakah filternya sampai
- at: 1562
  label: Kembali ke tampilan awal
questions:
- q: Mengapa menaruh gambar di container, bukan di widget gambar?
  a: Widget biasanya tidak bisa saling tumpuk di kanvas. Container bisa punya gambar latar dan tetap memuat widget lain, di sini link, di dalamnya.
- q: Widget link tidak membuka apa pun. Apa yang diperiksa dulu?
  a: Apakah dashboard target benar-benar sudah dipilih. Tipenya bisa diatur ke saved dashboard sementara dashboard-nya sendiri masih kosong.
- q: Bagaimana pengguna menghapus semua pilihan sekaligus?
  a: Dengan tombol Return to Initial View. Tombol ini mengembalikan pilihan dan filter ke keadaan saat dashboard disimpan.
links:
- title: 'Trailhead: membuat widget dashboard interaktif'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Anda ingin logo yang membuka dashboard lain. Triknya gambar dengan link tak terlihat di atasnya.

1. Tambahkan container dan jadikan gambar itu sebagai latarnya. Atur agar pas dengan tinggi.
2. Taruh widget link di dalam container dan buat sebesar gambar.
3. Pilih dashboard target di link.
4. Atur warna latar link ke custom dan geser transparansinya sampai ujung.
5. Lakukan hal yang sama pada warna teksnya.

Di pratinjau Anda hanya melihat gambar, tetapi satu klik membuka dashboard.

Uji setiap link. Di video, salah satu link awalnya tidak melakukan apa-apa, karena belum ada dashboard yang dipilih sebagai target. Setelah diperbaiki, opportunity yang dipilih tetap terpilih di dashboard kedua.

Untuk menghapus klik dan mulai lagi, pakai **Return to Initial View**.

Link tak terlihat punya satu kelemahan: tidak ada yang tahu link itu ada. Pakai di tempat orang memang mengharapkan klik, seperti logo atau ikon.
