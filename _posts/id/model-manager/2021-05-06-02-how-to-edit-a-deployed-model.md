---
title: Edit model yang di-deploy dan cari ID prediksinya
nav: Edit pengaturan model
description: Perbaiki kolom hilang, nonaktifkan model, buka story di belakangnya, dan salin ID prediksi, semua di Model Manager tanpa deploy lagi.
lang: id
section: model-manager
number: 2
slug: how-to-edit-a-deployed-model
icon: settings-2
permalink: "/id/model-manager/how-to-edit-a-deployed-model/"
video: CMAFDfxLQLc
start: 129.9
end: 298.6
moments:
- at: 129
  label: Baca daftar prediksi
- at: 170
  label: Perbaiki kolom hilang di field map
- at: 200
  label: Nonaktifkan model atau buka story-nya
- at: 256
  label: Salin ID prediksi
- at: 271
  label: Beri skor record dan batas harian
questions:
- q: Di mana menemukan ID untuk memanggil prediksi dari Apex atau REST?
  a: Buka pengaturan prediksi di Model Manager. ID prediction definition ditampilkan di sana, dan diawali 1OR.
- q: Sebuah prediksi menampilkan peringatan kolom hilang. Apa yang diperiksa dulu?
  a: Field map. Kolom model mungkin belum dipetakan, atau field Salesforce yang dipetakan kosong atau diganti nama. Perbaiki mapping di pengaturan, jangan deploy lagi.
- q: Apa itu terminal state?
  a: Kondisi yang menyatakan record selesai, seperti Closed equals true pada opportunity. Hanya record selesai yang punya hasil nyata untuk dibandingkan dengan prediksi.
snippets:
- title: Minta prediksi lewat REST (POST .../smartdatadiscovery/predict)
  lang: json
  code: |
    {
      "predictionDefinition": "yourPredictionDefinitionId",
      "type": "RawData",
      "columnNames": ["Amount", "Region", "Lead_Source"],
      "rows": [["25000", "Germany", "Web"]]
    }
links:
- title: 'Trailhead: dapatkan prediksi dengan REST request'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
Klik sebuah prediksi untuk melihat modelnya. Kalau ada beberapa, angkanya menunjukkan urutan dicobanya.

Ada dua set pengaturan, dan orang sering tertukar:

1. **Model settings** berisi field map, filter segment, dan actionable variables. Ke sini saat peringatan menyatakan sebuah kolom hilang.
2. **Prediction settings** berisi objek, field yang menerima skor, dan terminal state.

Menu di sebelah model juga memungkinkan Anda menonaktifkannya atau membuka story asalnya. Itu membantu saat Anda menemukan model berbulan-bulan kemudian dan tidak ada yang ingat cara membuatnya. Salesforce sekarang kebanyakan menyebut "model" di tempat video menyebut "story".

Prediction settings juga menampilkan ID prediksi. Salin saat developer ingin memanggil prediksi lewat API.

Anda juga bisa memberi skor record dari sini. Ada batas per 24 jam. Kalau job besar mencapainya, scoring berhenti sementara dan lanjut esok harinya.
