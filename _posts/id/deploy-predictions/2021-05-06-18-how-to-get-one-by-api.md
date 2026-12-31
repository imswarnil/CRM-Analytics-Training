---
title: 'Prediksi lewat API: skor, alasan, perbaikan'
nav: Prediksi lewat API
description: Sistem lain mengirim nilai field ke Salesforce dan mendapat prediksi kembali. Lihat request-nya, dan pengaturan untuk alasan serta perbaikan.
lang: id
section: deploy-predictions
number: 18
slug: how-to-get-one-by-api
icon: braces
permalink: "/id/deploy-predictions/how-to-get-one-by-api/"
video: rrJG90wzjqw
start: 997.8
end: 1100.7
moments:
- at: 997
  label: Cara ketiga memakai prediksi
- at: 1010
  label: Kirim field, dapat jawaban
- at: 1023
  label: Yang tidak dikembalikan dataflow
- at: 1039
  label: Di mana dokumentasinya
- at: 1068
  label: Ketiga cara bersama
questions:
- q: Panggilan API Anda mengembalikan skor tetapi tanpa alasan. Mengapa?
  a: 'Sejak API versi 50.0, secara default hanya prediksi yang dikembalikan. Minta lebih di settings: maxMiddleValues untuk alasan teratas dan maxPrescriptions untuk perbaikan.'
- q: Berapa record Salesforce yang bisa diberi skor dalam satu request API?
  a: Sampai 200 record ID. Untuk lebih banyak, pecah jadi beberapa request atau pakai bulk scoring job.
snippets:
- title: Request ke POST /smartdatadiscovery/predict
  lang: json
  code: |
    {
      "predictionDefinition": "YOUR_PREDICTION_ID",
      "type": "RawData",
      "columnNames": ["City", "Month", "Item", "Promotion", "Discount"],
      "rows": [["Boston", "August", "Sunglasses", "None", "0.05"]],
      "settings": { "maxMiddleValues": 3, "maxPrescriptions": 3 }
    }
links:
- title: 'Trailhead: dapatkan prediksi dengan REST request'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
Toko web atau alat perencanaan bisa memakai prediksi yang sama. Ia mengirim request ke Salesforce berisi tiga hal: ID prediksi, nama kolom, dan satu atau lebih baris nilai. Jawabannya satu prediksi per baris, dalam urutan sama.

Anda juga bisa mengirim ID record Salesforce, kalau prediksinya milik objek itu. Lalu Salesforce membaca nilainya sendiri.

API bisa mengembalikan skor, alasan utama, dan saran perbaikan. Dua yang terakhir harus Anda minta di settings. Dataflow di video ini hanya memberi skor.

Anda butuh license yang menyertakan Einstein Discovery, dan developer untuk membuat panggilannya.

Sekarang Anda tahu ketiga cara:

- **Record page**, untuk keputusan tentang satu record
- **Dataset**, untuk daftar, dashboard, dan uji diam-diam
- **API**, untuk semua di luar Salesforce

Semuanya bisa memakai model yang sama, jadi Anda melatihnya sekali dan memilih tempat yang cocok untuk pengguna.
