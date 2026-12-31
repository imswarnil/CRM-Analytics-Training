---
title: Empat lapisan keamanan dataset
nav: Empat lapisan akses
description: Login, lisensi dan izin, pembagian app, lalu baris. Periksa empat lapisan ini berurutan saat pengguna melihat terlalu banyak atau tidak sama sekali.
lang: id
section: security
number: 1
slug: the-four-layers-explained
icon: layers-2
permalink: "/id/security/the-four-layers-explained/"
video: bMAmFPI1qLY
start: 3.4
end: 134.9
moments:
- at: 3
  label: 'Login: siapa Anda?'
- at: 28
  label: Lisensi dan izin
- at: 68
  label: Akses ke app
- at: 81
  label: Akses ke baris
- at: 107
  label: Bagaimana dengan field tunggal?
questions:
- q: Dua pengguna membuka dashboard yang sama dan melihat total berbeda. Apakah itu kesalahan?
  a: Biasanya bukan. Row-level security di dataset memberi tiap pengguna hanya baris yang boleh dilihatnya, jadi totalnya berbeda.
- q: Bagaimana menyembunyikan satu field sensitif dari sebagian pengguna CRM Analytics?
  a: Dataset tidak punya field-level security. Jangan masukkan field itu ke dataset bersama dan buat dataset kedua yang memuatnya di app yang hanya bisa dibuka orang yang tepat.
links:
- title: 'Trailhead: mengatur akses dan mengamankan data Anda'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
- title: 'Salesforce: panduan keamanan Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Akses di CRM Analytics ditentukan dalam empat lapisan, dari luar ke dalam.

1. **Login.** Anda pengguna Salesforce dan bisa masuk.
2. **Lisensi dan izin.** Permission set license dan permission set menentukan apa yang boleh Anda lakukan, seperti melihat, menjelajahi, atau membangun.
3. **App.** Dashboard, lens, dan dataset berada di app. Kalau sebuah app tidak dibagikan kepada Anda, Anda bahkan tidak tahu app itu ada.
4. **Baris.** Dua orang membuka dashboard yang sama. Satu melihat 10.000 baris, yang lain 5.000. Keamanan dataset yang menentukan ini.

Saat ada yang melaporkan masalah, telusuri lapisan dalam urutan ini. "Saya tidak menemukan dashboard" adalah lapisan tiga. "Dashboard-nya kosong" biasanya lapisan empat.

Field-level security Salesforce tidak terbawa ke dataset. Kalau Integration User bisa membaca field gaji dan Anda memasukkannya ke dataset, semua orang dengan akses ke dataset itu bisa melihatnya. Jangan sertakan field seperti itu, atau simpan di dataset terpisah.
