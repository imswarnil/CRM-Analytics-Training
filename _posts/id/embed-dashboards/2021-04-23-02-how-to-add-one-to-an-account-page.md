---
title: Sematkan dashboard di halaman akun
description: Edit halaman akun di Lightning App Builder, seret komponen CRM Analytics Dashboard ke halaman, dan pilih dashboard yang ditampilkan.
lang: id
section: embed-dashboards
number: 2
slug: how-to-add-one-to-an-account-page
nav: Tambah ke halaman
icon: app-window
permalink: "/id/embed-dashboards/how-to-add-one-to-an-account-page/"
video: keuwXKOcp1g
start: 138.5
end: 261.4
moments:
- at: 138
  label: 'Dua bagian: taruh dan filter'
- at: 168
  label: Buka sebuah akun
- at: 200
  label: Edit halaman dan tambahkan komponen
- at: 227
  label: Pilih dashboard yang benar
- at: 240
  label: Desain dashboard untuk ruang ini
questions:
- q: Alat apa yang dipakai untuk menaruh dashboard di halaman record?
  a: Lightning App Builder. Buka sebuah record, pilih Edit Page, dan seret komponen CRM Analytics Dashboard ke halaman. Lalu simpan, dan aktifkan halaman kalau masih baru.
- q: Sebagian pengguna melihat dashboard tersemat dan sebagian melihat error. Mengapa?
  a: Halamannya terlihat oleh semua, tetapi dashboard butuh lisensi CRM Analytics dan akses ke app-nya. Sembunyikan komponen dari pengguna lain dengan visibility rule.
---
Anda tidak butuh kode untuk menaruh dashboard di halaman record.

1. Di Salesforce, buka Accounts dan buka akun mana saja. Kalau daftarnya kosong, ubah dari Recently Viewed ke All Accounts.
2. Buka menu ikon roda gigi di kanan atas dan pilih **Edit Page**. Lightning App Builder terbuka.
3. Cari komponen dashboard analitik di daftar sebelah kiri. Pada 2021 namanya masih Einstein Analytics.
4. Seret ke posisi yang Anda inginkan di halaman.
5. Mungkin terpilih dashboard yang baru-baru ini Anda buka. Kalau bukan itu yang benar, cari milik Anda di panel kanan.

Dashboard besar yang dibuat untuk layar penuh terlihat buruk di setengah halaman. Buat yang terpisah untuk tempat ini, dengan beberapa angka dan satu atau dua chart.

Sampai di sini dashboard menampilkan semua akun sekaligus. Langkah berikutnya adalah filter yang membatasinya ke record yang tampil di layar.
