---
title: Mengapa halaman dashboard lebih cepat dimuat
nav: Mengapa pakai halaman
description: Halaman (page) membagi dashboard CRM Analytics sehingga hanya query halaman terbuka yang berjalan. Lihat kapan memakainya dan batas 20 halaman.
lang: id
section: dashboard-pages
number: 1
slug: why-pages-are-faster
icon: gauge
permalink: "/id/dashboard-pages/why-pages-are-faster/"
video: eBN3EyA-wN8
start: 4.3
end: 97.1
moments:
- at: 4
  label: Query berjalan per halaman
- at: 44
  label: Tampilkan dan sembunyikan widget
- at: 56
  label: Batas 20 halaman
questions:
- q: Dashboard dengan 40 query lambat terbuka. Bagaimana halaman bisa membantu?
  a: Pindahkan widget yang tidak langsung dibutuhkan ke halaman lain. Hanya query di balik halaman yang terlihat yang berjalan saat dibuka, jadi halaman pertama tidak perlu menunggu sebanyak itu.
- q: Apa yang bisa dilakukan dengan halaman selain membagi dashboard panjang?
  a: Anda bisa meniru tampil dan sembunyi. Dua halaman dengan layout sama, satu dengan tabel dan satu tanpa, terlihat seperti satu dashboard yang membuka dan menutup tabel.
---
Halaman dashboard bekerja seperti tab di dalam satu dashboard. Ada dua alasan bagus memakainya.

**Kecepatan.** Setiap chart, tabel, dan angka punya query di belakangnya. Dengan 40 query di satu halaman, semuanya mulai saat dashboard dibuka. Taruh 15 di halaman pertama dan 25 di halaman kedua, dan pengguna hanya menunggu 15 yang pertama.

**Menampilkan dan menyembunyikan.** Halaman juga bisa berperan sebagai dua keadaan dari layar yang sama. Satu halaman punya tabel detail, yang lain tidak, dan sebuah tombol berpindah di antara keduanya. Bagi pengguna terlihat seperti satu dashboard yang berubah.

Satu dashboard bisa punya sampai 20 halaman. Itu batas, bukan target. Kalau Anda butuh jauh lebih banyak, isinya mungkin menjawab beberapa pertanyaan berbeda dan sebaiknya menjadi beberapa dashboard yang saling ditautkan.

Taruh yang dibutuhkan orang setiap hari di halaman pertama. Detail bisa menunggu di halaman yang hanya dibuka saat ada yang memintanya.
