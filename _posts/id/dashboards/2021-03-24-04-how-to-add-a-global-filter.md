---
title: Tambahkan global filter ke dashboard
nav: Panel global filter
description: Tambahkan panel global filter, pilih field-nya, kunci nilai untuk viewer, dan sesuaikan tampilannya. Lihat juga mengapa memfilter lebih awal bisa mempercepat chart.
lang: id
section: dashboards
number: 4
slug: how-to-add-a-global-filter
icon: funnel
permalink: "/id/dashboards/how-to-add-a-global-filter/"
video: pBkGxhKw5p4
start: 583.5
end: 830.5
moments:
- at: 583
  label: Apa fungsi global filter
- at: 597
  label: 20 juta baris atau 5 juta
- at: 645
  label: Tambahkan panel dan field-nya
- at: 701
  label: Kunci sebuah filter
- at: 729
  label: Hapus panel, filternya tetap
- at: 760
  label: Samakan panel dengan halaman
questions:
- q: Apa perbedaan global filter dan widget list?
  a: Global filter menerapkan kondisi yang sama ke banyak query tetapi tidak bisa memicu selection binding. Widget list punya query sendiri, dan pilihannya bisa memfilter widget lain atau menggerakkan binding.
- q: Bagaimana global filter bisa membantu performa?
  a: Ia mempersempit baris yang harus dibaca tiap query. Dengan sepuluh chart di satu dataset besar, penghematannya terhitung sepuluh kali.
- q: Apakah filter yang dikunci cara untuk melindungi data?
  a: Tidak. Ia hanya menetapkan apa yang ditampilkan dashboard ini. Untuk mengatur baris yang boleh dilihat pengguna, pakai row-level security di dataset.
links:
- title: 'Trailhead: menambahkan selector yang memfilter dashboard'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
Global filter menerapkan satu kondisi ke banyak chart sekaligus. Ia juga menghemat kerja: kalau dataset punya 20 juta baris dan filter menyisakan 5 juta, tiap chart lebih sedikit menghitung.

1. Seret panel filter ke halaman dan tekan tanda plus.
2. Pilih dataset, lalu field-nya, misalnya nama akun dan tipe akun.
3. Di properti, sembunyikan judul dan atur jumlah filter per baris sesuai yang Anda pakai.
4. Atur warna untuk field, nilai, dan latar.

**Mengunci.** Anda bisa memilih sebuah nilai dan menguncinya. Viewer melihat filternya tetapi tidak bisa mengubahnya. Di video, panel lalu dihapus, dan filternya tetap bekerja, hanya tidak terlihat.

Filter tersembunyi menghasilkan angka yang belakangan tidak bisa dijelaskan siapa pun. Kalau memakainya, tulis di widget teks. Dan jangan anggap itu sebagai keamanan: baris yang tidak boleh dilihat orang harus berada di balik security predicate.
