---
title: Tampilkan dashboard di aplikasi seluler Salesforce
description: Alihkan halaman record ke tampilan ponsel, tambahkan lagi komponen dashboard, dan atur filternya. Aplikasi lalu memakai layout seluler dashboard.
lang: id
section: embed-dashboards
number: 4
slug: how-to-show-one-in-the-salesforce-app
nav: Di halaman ponsel
icon: tablet-smartphone
permalink: "/id/embed-dashboards/how-to-show-one-in-the-salesforce-app/"
video: keuwXKOcp1g
start: 435.9
end: 643.6
moments:
- at: 435
  label: Desktop dan ponsel terpisah
- at: 452
  label: Aplikasi Salesforce atau Analytics?
- at: 502
  label: Tambahkan komponen ke halaman ponsel
- at: 535
  label: Layout seluler yang dipakai
- at: 570
  label: Layout untuk iOS dan Android
- at: 596
  label: Periksa hasilnya
questions:
- q: Dashboard ada di halaman akun di komputer tetapi tidak ada di ponsel. Mengapa?
  a: Tampilan ponsel halaman itu diatur terpisah. Alihkan Lightning App Builder ke ponsel, tambahkan komponen di sana, dan atur filternya lagi.
- q: Layout dashboard mana yang muncul di aplikasi seluler Salesforce?
  a: Layout yang properti perangkatnya cocok dengan ponsel. Pratinjau di Lightning App Builder bisa menampilkan yang lain, jadi periksa di ponsel sungguhan.
---
Dashboard yang Anda tambahkan ke halaman desktop tidak otomatis muncul di ponsel. Tampilan ponsel diatur terpisah.

Pastikan dulu aplikasi mana yang Anda maksud. **Aplikasi CRM Analytics** untuk menjelajahi dashboard dan data. **Aplikasi Salesforce** tempat orang bekerja dengan record. Di sini dashboard muncul di akun di dalam aplikasi Salesforce, tempat pengguna bisa mengetuk dan memperbesar chart, tetapi kemampuannya lebih sedikit daripada di aplikasi Analytics.

1. Edit halaman akun dan ubah tampilan dari desktop ke ponsel.
2. Seret komponen dashboard ke halaman ponsel.
3. Tambahkan lagi filternya, satu untuk tiap dataset. Filter tidak disalin dari desktop.
4. Simpan, lalu periksa di ponsel sungguhan.

Kalau dashboard punya layout seluler, ponsel memakainya, meskipun editor halaman mungkin menampilkan yang desktop. Anda bisa punya satu layout untuk iOS dan satu untuk Android dengan mengatur platform pada masing-masing.

Lalu buka sebuah akun dan pastikan hanya opportunity-nya yang muncul.
