---
title: Buat layout ponsel untuk dashboard
description: Buat layout seluler sebagai langkah terakhir desain dashboard, buang yang tidak dibutuhkan ponsel, dan uji di aplikasi seluler CRM Analytics.
lang: id
section: mobile
number: 1
slug: how-to-create-a-phone-layout
nav: Layout ponsel
icon: smartphone
permalink: "/id/mobile/how-to-create-a-phone-layout/"
video: xX95CqeAAwY
start: 3.9
end: 213.6
moments:
- at: 3
  label: Mengapa layout dikerjakan terakhir
- at: 41
  label: Tampilan ponsel tanpa layout khusus
- at: 97
  label: Buat layout ponsel
- at: 120
  label: Hapus dan pindahkan widget
- at: 142
  label: Periksa di ponsel
- at: 164
  label: Layout desktop tidak berubah
questions:
- q: Bagaimana CRM Analytics memilih layout dashboard yang ditampilkan?
  a: Ia membandingkan perangkat dengan properti perangkat tiap layout dan mengambil yang paling banyak cocok. Kalau tidak ada yang pas, ia memakai layout pertama, biasanya Default.
- q: Kalau Anda menghapus widget dari layout ponsel, apakah hilang dari desktop?
  a: Tidak. Widget hanya dihapus dari layout itu. Anda bisa mengembalikannya dari daftar widget yang tidak dipakai.
links:
- title: 'Trailhead: bawa CRM Analytics ke mana saja dengan dashboard seluler'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_take_analytics_on_the_go
---
Dashboard tanpa layout ponsel tetap terbuka di ponsel. Aplikasi menata widget-nya sendiri, tetapi hasilnya sering berdesakan.

Jadikan ini langkah terakhir. Setelah punya dua layout, chart baru harus ditaruh di keduanya secara manual.

1. Dalam mode edit, buka menu layout di bagian atas dan pilih **Manage Layouts**.
2. Buat layout baru untuk ponsel dan beri nama. Awalnya berupa salinan layout default.
3. Buang yang tidak dibutuhkan pengguna ponsel, seperti link tambahan atau filter tanggal.
4. Pindahkan dan ubah ukuran sisanya, dengan angka terpenting di urutan pertama.
5. Simpan, lalu buka dashboard di aplikasi seluler pada ponsel sungguhan. Tarik ke bawah untuk memuat ulang kalau masih terlihat versi lama.

Menghapus widget di sini tidak menyentuh layout desktop.

Kalau ponsel menampilkan layout yang salah, periksa properti perangkat tiap layout. Layout dengan properti paling banyak cocok yang menang.
