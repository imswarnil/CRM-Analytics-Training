---
title: Enam pertanyaan sebelum membangun model
nav: Enam pertanyaan rencana
description: Rencanakan proyek Einstein Discovery dengan enam pertanyaan tentang masalah, outcome, tingkat detail, rentang waktu, dan input.
lang: id
section: einstein-discovery
number: 6
slug: what-to-ask-before-you-build-a-model
icon: list-checks
permalink: "/id/einstein-discovery/what-to-ask-before-you-build-a-model/"
video: R1xLX3gdl0Q
start: 1300.1
end: 1612.2
moments:
- at: 1300
  label: Mengapa memakai template
- at: 1334
  label: '1 dan 2: masalah dan variabel'
- at: 1392
  label: '3: apakah variabelnya sehat?'
- at: 1477
  label: '4: satu baris per apa?'
- at: 1506
  label: '5: sejauh apa ke belakang?'
- at: 1532
  label: '6: input yang mana?'
questions:
- q: Bagaimana memilih berapa tahun riwayat untuk melatih model?
  a: Pakai periode yang masih mirip bisnis hari ini. Kalau produk, harga, atau proses berubah dua tahun lalu, baris lama bisa mengajarkan aturan yang tidak berlaku lagi.
- q: Mengapa dataset churn pelanggan harus punya satu baris per pelanggan?
  a: Model memperlakukan tiap baris sebagai satu observasi. Kalau seorang pelanggan muncul berkali-kali, ia dihitung lebih dari yang lain dan hasilnya tidak lagi tentang pelanggan.
links:
- title: 'Trailhead: kenali Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
Jawab enam pertanyaan ini di kertas sebelum membuka alatnya:

1. **Masalah apa yang ingin kita selesaikan?** Sepakati satu, meskipun rapat memberi sepuluh.
2. **Variabel apa yang melacaknya?** Untuk pelanggan yang hilang, bisa berupa flag churn.
3. **Ada yang salah dengan variabel itu?** Setiap pelanggan suatu hari akan pergi, jadi flag tanpa batas waktu tidak bermakna banyak. "Pergi dalam satu tahun" lebih baik. Untuk promosi, putuskan apakah Anda mengukur setelah satu hari atau satu minggu.
4. **Satu baris mewakili apa?** Satu pelanggan atau satu opportunity, tanpa pengulangan.
5. **Berapa banyak riwayat yang dibutuhkan?** Keluarkan tahun saat bisnis bekerja berbeda.
6. **Input mana yang masuk akal?** Pakai hanya yang diketahui pada saat prediksi.

Pertanyaan terakhir menjebak banyak orang. Lost reason diisi setelah deal ditutup. Dengan field itu, model tampak hampir sempurna saat diuji dan tidak berguna pada deal terbuka, yang field-nya masih kosong.
