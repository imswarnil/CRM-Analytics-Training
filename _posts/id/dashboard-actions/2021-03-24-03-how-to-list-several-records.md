---
title: Action dashboard yang menampilkan daftar beberapa record
description: Klik nama akun dan pilih salah satu opportunity-nya. Display fields membedakan record. Simpan, muat ulang dashboard, dan uji kedua kasus.
lang: id
section: dashboard-actions
number: 3
slug: how-to-list-several-records
nav: Pilih dari banyak record
icon: list
permalink: "/id/dashboard-actions/how-to-list-several-records/"
video: vr5qqwdUbac
start: 282.7
end: 476.9
moments:
- at: 282
  label: Dari akun ke opportunity-nya
- at: 312
  label: Aturan ID sama, display fields lebih banyak
- at: 341
  label: Simpan dan muat ulang
- at: 356
  label: Uji menu opportunity
- at: 402
  label: Satu kecocokan atau banyak
questions:
- q: Untuk apa display fields di sebuah action?
  a: Saat satu nilai cocok dengan beberapa record, pengguna mendapat daftar untuk dipilih. Display fields adalah kolom daftar itu, jadi pilih yang membedakan record, seperti nama dan pemilik.
- q: Anda sudah menyimpan action tetapi dashboard tidak menampilkan menu. Apa yang Anda coba?
  a: Muat ulang dashboard, karena masih memakai pengaturan dataset lama. Lalu periksa apakah widget memakai dataset dan field itu, dan apakah Anda dalam mode lihat.
---
Action tidak harus membuka record yang diklik. Di sini klik pada nama akun mengarah ke **opportunity** milik akun itu.

1. Di **Configure Actions**, tambahkan field Account Name.
2. Pilih Opportunity sebagai objek dan Opportunity ID sebagai record ID. ID selalu milik objek yang ingin dibuka, bukan milik field yang diklik.
3. Tambahkan tiga display fields: nama akun, nama opportunity, dan pemilik.
4. Izinkan membuka record dan quick action, lalu simpan.
5. Tutup dataset dan muat ulang dashboard, kalau tidak Anda tidak akan melihat perubahannya.

Sekarang uji kedua kasus. Akun dengan satu opportunity langsung membukanya, tanpa daftar. Akun dengan dua opportunity menampilkan jendela kecil berisi display fields Anda, dan pengguna memilih satu.

Kalau yang ditampilkan di sana hanya nama akun, semua baris terlihat sama dan tidak ada yang bisa memilih.

Menu yang sama menjalankan quick action, misalnya membuat case.
