---
title: 'Faceting: cara satu klik memfilter chart lain'
nav: Klik untuk filter chart
description: Pilih sebuah bar dan peta melompat ke negara bagiannya. Pelajari cara faceting menghubungkan widget, mengizinkan banyak pilihan, dan mengapa ada baris tanpa state.
lang: id
section: dashboards
number: 8
slug: how-one-click-filters-other-charts
icon: mouse-pointer-2
permalink: "/id/dashboards/how-one-click-filters-other-charts/"
video: pBkGxhKw5p4
start: 1320.3
end: 1404.7
moments:
- at: 1320
  label: Coba kedua chart di pratinjau
- at: 1332
  label: Satu klik memperbesar peta
- at: 1344
  label: Hanya satu pilihan sekali waktu
- at: 1379
  label: Mengapa sebagian deal tanpa state
questions:
- q: Sebuah chart harus mengirim pilihannya ke chart lain tetapi tidak bereaksi terhadap mereka. Bisakah?
  a: Bisa. Faceting punya pengaturan terpisah untuk mengirim pilihan dan untuk menerapkan filter dari widget lain, jadi satu bisa dimatikan dan yang lain tetap.
- q: Anda mengklik sebuah opportunity dan peta jadi kosong. Apakah dashboard-nya rusak?
  a: Kemungkinan tidak. Akunnya mungkin tidak punya billing state, atau opportunity-nya tidak punya akun. Lihat barisnya di tabel sebelum mengubah dashboard.
links:
- title: 'Trailhead: membuat widget dashboard interaktif'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Buka pratinjau dan klik satu opportunity. Peta memperbesar negara bagian akunnya. Anda tidak mengatur ini. Widget dengan query pada dataset yang sama saling memfilter secara bawaan, dan ini disebut faceting.

Anda mengaturnya di pengaturan tiap query:

- **Faceting** menentukan query lain mana yang didengarkannya: semua, sebagian, atau tidak ada.
- **Broadcasting** menentukan apakah pilihannya sendiri dikirim ke yang lain.
- **Selection type** menentukan apakah pengguna bisa memilih satu nilai atau beberapa. Bar chart di video mengizinkan satu.

Sebagian klik menghasilkan peta kosong. Itu masalah data. Opportunity-nya tidak punya akun, atau akunnya tidak punya billing state.

Putuskan penanganan celah seperti itu di recipe, misalnya dengan mengganti nilai kosong dengan "Unknown". Kalau tidak, pengguna akan menemukannya saat rapat dan berhenti memercayai halaman tersebut.

Faceting bekerja di dalam satu dataset. Chart pada dataset berbeda butuh koneksi di antara keduanya.
