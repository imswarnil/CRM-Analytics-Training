---
title: Tambahkan tab Analytics dan buat app pertama Anda
nav: Tab Analytics dan app
description: Pasang tab Analytics di app Salesforce supaya mudah ditemukan, lalu buat app kosong untuk menyimpan pekerjaan dan mengatur siapa yang bisa membukanya.
lang: id
section: explore-data
number: 1
slug: how-to-create-your-first-app
icon: panel-top
permalink: "/id/explore-data/how-to-create-your-first-app/"
video: G3NLtd5A1VM
start: 15.9
end: 171.8
moments:
- at: 15
  label: Tab-nya tidak ada di Sales
- at: 55
  label: Tambahkan ke navigation bar
- at: 85
  label: Buat app kosong
- at: 131
  label: Bagikan app
questions:
- q: Pengguna bilang tidak menemukan CRM Analytics di Salesforce. Apa yang Anda periksa?
  a: Periksa dulu lisensi dan permission set mereka. Lalu tambahkan tab Analytics ke app Lightning yang mereka pakai, atau tunjukkan Analytics Studio di App Launcher.
- q: Apa yang terjadi saat Anda membagikan app ke sebuah role?
  a: Orang di role itu bisa membuka dashboard, lens, dan dataset di app tersebut dengan tingkat akses yang Anda berikan. Row-level security di dataset tetap membatasi baris yang mereka lihat.
links:
- title: 'Trailhead: membuat app CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_apps_basics/wave_apps_creating_wave_apps
---
Kebanyakan pengguna tidak akan mencari analitik di App Launcher. Taruh di tempat mereka sudah bekerja:

1. Buka app Salesforce yang mereka pakai, misalnya Sales.
2. Pilih ikon pensil di ujung navigation bar.
3. Tambahkan **Analytics**, seret ke posisi lebih atas, lalu simpan.

Ini mengubah navigation bar milik Anda sendiri. Untuk memberikan tab itu ke semua orang, admin menambahkannya ke app di App Manager.

Berikutnya, siapkan tempat untuk pekerjaan Anda. Di Analytics Studio, pilih **Create**, lalu **App**, lalu app kosong, dan beri nama. Awalnya kosong. Nanti app ini menampung dataset, lens, dan dashboard.

App lebih dari sekadar folder. Tombol **Share**-nya menentukan siapa yang bisa masuk: pengguna satu per satu, grup, atau role dari Salesforce. Orang tanpa akses tidak mendapat error. App-nya hanya tidak muncul di daftar mereka, karena itu "saya tidak bisa melihat dashboard" sering berarti "app-nya belum dibagikan ke saya".

Rencanakan app berdasarkan orang yang memakainya, bukan berdasarkan dataset.
