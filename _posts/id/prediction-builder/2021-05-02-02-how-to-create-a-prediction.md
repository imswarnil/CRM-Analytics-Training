---
title: Buat prediksi dan pilih segment
description: Mulai prediksi baru di Setup, pilih objek Salesforce, dan pakai segment untuk mengeluarkan record yang jawabannya sudah diketahui.
lang: id
section: prediction-builder
number: 2
slug: how-to-create-a-prediction
nav: Buat dan segmentasikan
icon: target
permalink: "/id/prediction-builder/how-to-create-a-prediction/"
video: xnCiaQRCIX8
start: 125.7
end: 222.8
moments:
- at: 125
  label: Buka Prediction Builder di Setup
- at: 151
  label: Beri nama dan pilih objek
- at: 174
  label: Mengapa memakai segment
- at: 193
  label: Keluarkan kasus yang sudah jelas
questions:
- q: Apa itu segment di Einstein Prediction Builder?
  a: Filter yang menentukan record mana yang diprediksi. Record di luar segment tidak dipakai untuk belajar dan tidak mendapat skor.
- q: Kapan Anda membuat dua prediksi untuk pertanyaan yang sama?
  a: Saat dua kelompok berperilaku sangat berbeda, seperti pelanggan baru dan lama, dan tiap kelompok punya cukup record untuk belajar.
---
1. Di Setup, buka Einstein Prediction Builder.
2. Buat prediksi baru dan beri nama yang jelas. Di sini "Will Pay Late".
3. Pilih objeknya. Objek standar dan custom sama-sama bisa, dan yang ini objek Invoice custom.
4. Putuskan apakah Anda butuh segment.

Segment adalah filter pada record. Ada dua alasan bagus untuk memakainya.

**Kelompok berperilaku berbeda.** Pelanggan di dua negara bagian atau dua negara bisa membayar dengan cara sangat berbeda. Anda bisa membuat satu prediksi untuk tiap kelompok.

**Jawabannya sudah jelas.** Sebagian pelanggan membayar otomatis, jadi tidak pernah telat. Tidak ada yang perlu diprediksi untuk mereka. Kalau dibiarkan, hasilnya terlihat lebih baik daripada kenyataan, karena kasus mudah selalu benar. Di contoh, hanya invoice dengan auto pay dimatikan yang dimasukkan.

Jangan memotong terlalu kecil. Tiap segment butuh cukup record lama untuk belajar, jadi mulai dengan seluruh kelompok kecuali Anda punya alasan memecahnya.
