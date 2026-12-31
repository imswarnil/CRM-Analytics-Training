---
title: Temukan pendorong win rate di report Salesforce
nav: Maksimalkan win rate
description: Buat analisis dengan goal, baca kolom mana yang paling penting, dan bandingkan ukuran deal serta wilayah untuk melihat di mana win rate naik atau turun.
lang: id
section: analyze-reports
number: 2
slug: what-drives-the-win-rate
icon: target
permalink: "/id/analyze-reports/what-drives-the-win-rate/"
video: TAsGCH0nJYM
start: 124.5
end: 254.2
moments:
- at: 124
  label: Buat analisis baru
- at: 136
  label: Kolom mana yang bisa jadi goal
- at: 156
  label: Rata-rata win rate dan kolom teratas
- at: 169
  label: Deal kecil lebih baik
- at: 193
  label: Bandingkan wilayah
questions:
- q: Kolom mana yang bisa dipilih sebagai goal analisis report?
  a: Angka, atau kolom dengan dua nilai seperti won dan lost. Lalu pilih maximize atau minimize.
- q: Mengapa opportunity terbuka harus dikeluarkan dari analisis win rate?
  a: Mereka belum punya hasil. Kalau dihitung tidak menang, rata-ratanya terlalu rendah dan insight menggambarkan deal yang belum selesai.
links:
- title: 'Trailhead: temukan insight report baru'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
Analisis kemunculan memberi tahu apa yang umum. Untuk mengetahui apa yang mengarah ke kemenangan, buat analisis kedua.

1. Klik ikon home di panel dan buat analisis baru.
2. Pilih kolomnya, di sini won atau lost, dan maximize.
3. Lihat ringkasan. Rata-rata win rate di report ini 22,6%.
4. Periksa kolom mana yang paling kuat kaitannya dengan hasil. Di sini amount opportunity.

Klik amount untuk melihat detailnya. Deal kecil lebih sering menang. Untuk deal di bawah 5.000 dolar, hasil terbaik datang saat tahap sales butuh sekitar 11 sampai 16 hari, dan saat deal datang lewat telesales.

Lalu kembali dan pilih region. Midwest di atas rata-rata dan Southwest jauh di bawah. Klik Southwest untuk melihat kolom lain apa yang menyertai hasil lemah.

Sebelum menjalankannya, filter report ke deal yang sudah ditutup. Buang juga kolom yang sudah memberi jawaban, seperti stage. Kalau tidak, insight teratas hanya memberi tahu bahwa deal closed won dimenangkan.
