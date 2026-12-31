---
title: 'Einstein Discovery for Reports: pakai tombol Analyze'
nav: Analisis sebuah report
description: Klik Analyze pada report Salesforce untuk melihat nilai mana yang muncul lebih atau kurang sering dari dugaan, lalu cari dan filter insight-nya.
lang: id
section: analyze-reports
number: 1
slug: how-to-use-the-analyze-button
icon: scan-search
permalink: "/id/analyze-reports/how-to-use-the-analyze-button/"
video: TAsGCH0nJYM
start: 4.6
end: 124.7
moments:
- at: 4
  label: Nama sebelumnya
- at: 28
  label: Tombol Analyze
- at: 42
  label: Analisis kemunculan
- at: 79
  label: Cari sebuah nilai
- at: 106
  label: Tampilkan hanya insight negatif
questions:
- q: Apa yang dibutuhkan sebelum tombol Analyze berfungsi pada report?
  a: License CRM Analytics Plus, permission "Can Run Einstein Discovery for Reports", dan report tabular atau summary dengan minimal 2 kolom dan 50 baris.
- q: Apakah Anda butuh dataset untuk memakai Einstein Discovery for Reports?
  a: Tidak. Ia bekerja pada baris report itu sendiri, jadi Anda tidak perlu sync data atau membuat recipe dulu.
- q: Berapa batas ukuran report yang dianalisis?
  a: Sampai 50 kolom dan 500.000 baris. Keluarkan kolom ID dan kolom dengan lebih dari 100 nilai berbeda.
links:
- title: 'Trailhead: temukan insight report baru'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
Anda tidak butuh dataset untuk mendapat insight. Einstein Discovery for Reports, dulu disebut Einstein Data Insights, bekerja pada report Salesforce biasa.

1. Buka report dan klik **Analyze**.
2. Pertama kali, ia memulai analisis kemunculan sendiri.
3. Baca insight di panel.

Analisis kemunculan menghitung baris. Ia memberi tahu nilai mana yang muncul lebih atau kurang sering dari yang Anda duga. Di contoh, car accessories adalah grup supplies paling umum. Ia juga lebih umum di deal yang dimenangkan dan di wilayah Mid-Atlantic.

Untuk menemukan yang Anda butuhkan, ketik kolom atau nilai di kotak pencarian, atau pakai filter insight positif dan negatif. Di analisis ini, negatif tidak berarti buruk. Artinya nilai itu muncul lebih jarang daripada yang lain.

Kalau tombolnya tidak ada, periksa license dan permission dulu. Lalu periksa tipe report: harus tabular atau summary, dengan minimal 50 baris.
