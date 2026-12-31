---
title: 'Istilah Einstein Discovery: glosarium singkat'
nav: Glosarium istilah
description: Arti sederhana binning, feature, outlier, strong indicator, collinearity, data leakage, segment, dan terminal state.
lang: id
section: einstein-discovery
number: 14
slug: terms-explained
icon: book-a
permalink: "/id/einstein-discovery/terms-explained/"
video: 8j8znCSR_SU
start: 1793.9
end: 2089.6
moments:
- at: 1793
  label: Kata-kata persiapan data
- at: 1840
  label: Input, kategori, dan feature
- at: 1910
  label: Binning dan grain
- at: 1943
  label: Outlier dan strong indicator
- at: 1978
  label: Collinearity dan leakage
- at: 2020
  label: Kata-kata untuk prediksi
questions:
- q: Apa itu one-hot encoding, dan apakah Anda harus melakukannya untuk Einstein Discovery?
  a: Mengubah tiap nilai kolom teks menjadi kolom ya atau tidak sendiri, sehingga model bisa memakainya. Einstein Discovery melakukannya untuk Anda.
- q: Bagaimana memperlakukan outlier sebelum membangun model?
  a: Periksa dulu apakah itu error atau nyata. Tiga deal senilai 20 juta di antara deal di bawah 1 juta bisa menarik rata-rata, jadi Anda bisa memfilternya atau memberinya model terpisah.
- q: Apa itu field mapping saat deploy model?
  a: Anda menghubungkan tiap input model ke field Salesforce. Kalau input hilang atau dipetakan ke field yang salah, skornya kurang akurat.
links:
- title: 'Trailhead: kenali Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
**Menyiapkan data**
- **Derived field:** field yang Anda buat, seperti durasi atau flag.
- **Grain:** apa yang diwakili satu baris.

**Membangun**
- **Input dan output:** field yang mungkin berpengaruh, dan hasil yang ingin diubah.
- **Categorical variable:** kolom teks, disebut dimension di CRM Analytics.
- **Feature:** input untuk model. Untuk kolom teks, tiap nilai, seperti satu wilayah, dihitung sebagai feature sendiri.
- **Binning:** memasukkan angka ke dalam rentang.
- **Outlier:** nilai yang jauh dari yang lain.
- **Strong indicator:** field yang hampir membocorkan jawaban.
- **Collinearity:** dua input menyatakan hal yang hampir sama, seperti kecamatan dan kode pos.
- **Data leakage:** input berisi informasi dari setelah kejadian.

**Memakai**
- **Segment:** sekelompok record dengan modelnya sendiri.
- **Terminal state:** titik saat hasil nyata sudah diketahui, seperti deal yang sudah ditutup.

Orang sering tertukar antara dua yang terakhir di kelompok kedua. Collinearity membuat alasan sulit dipisahkan. Leakage membuat seluruh model salah untuk record baru.
