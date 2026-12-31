---
title: 'Model Manager: pantau prediksi yang di-deploy'
nav: Pantau prediksi
description: Model Manager mendaftar setiap prediksi Einstein Discovery yang di-deploy, model aktifnya, jumlah skor yang dibuat, dan peringatan tentang data.
lang: id
section: model-manager
number: 1
slug: how-to-monitor-predictions
icon: activity
permalink: "/id/model-manager/how-to-monitor-predictions/"
video: CMAFDfxLQLc
start: 3.7
end: 130.2
moments:
- at: 3
  label: Mengapa prediksi perlu dipantau
- at: 27
  label: Prediksi dan model di bawahnya
- at: 52
  label: Peringatan tentang data
- at: 66
  label: Template akurasi
questions:
- q: Apa beda model dan prediction definition?
  a: Model adalah hasil latih dari satu analisis. Prediction definition adalah wadah yang di-deploy dan dipanggil Salesforce, dan bisa memuat beberapa model, masing-masing untuk segment record sendiri.
- q: Mengapa model bisa memburuk setelah go-live padahal tidak ada yang mengubahnya?
  a: 'Bisnis terus bergerak: produk, harga, atau tipe pelanggan baru muncul yang tidak ada di data latih. Ini disebut drift, dan diperbaiki dengan melatih ulang pada data terbaru.'
links:
- title: 'Trailhead: Deploy a Model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
- title: Mengelola model Einstein Discovery di lapangan
  url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
Deploy prediksi bukan akhir pekerjaan. Seseorang harus memeriksa bahwa ia masih memberi jawaban bagus, dan Model Manager adalah tempatnya. Buka Analytics Studio dan lihat dekat bagian bawah menu kiri.

Daftarnya menampilkan tiap prediksi yang di-deploy dan model di dalamnya. Tiga hal layak dilihat rutin:

- **Model aktif.** Satu prediksi bisa memakai satu atau beberapa model.
- **Total prediksi.** Ini menghitung run scoring, bukan record. Record yang diberi skor tiga kali dihitung tiga kali.
- **Peringatan.** Menunjuk kolom yang hilang, atau nilai yang tidak pernah dilihat model saat latihan.

Banyak masalah bisa diperbaiki di sini dengan mengedit pengaturan, jadi Anda tidak perlu deploy lagi.

Anda juga bisa membuat dashboard akurasi dari template. Ia membandingkan yang diprediksi dengan yang benar-benar terjadi, setelah record selesai. Kalau akurasi turun di bawah kebutuhan Anda, kembali ke data dan modelnya.
