---
title: Checklist sebelum deploy model Einstein Discovery
nav: Checklist pra-deployment
description: 'Yang diminta wizard deployment: nama, target, pemetaan field, segment, dan end state sebuah record. Lalu pantau di Model Manager.'
lang: id
section: deploy-predictions
number: 3
slug: what-to-check-first
icon: clipboard-check
permalink: "/id/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 459.9
end: 565.0
moments:
- at: 459
  label: Apa yang diminta deployment
- at: 482
  label: Model dan pemetaan field
- at: 501
  label: End state sebuah record
- at: 532
  label: Pantau di Model Manager
questions:
- q: Informasi apa yang harus siap untuk deployment itu sendiri?
  a: Objeknya, field untuk tiap variabel model, segment bila ada, field yang bisa diubah pengguna, dan aturan yang menyatakan kapan record selesai.
- q: Apa yang bisa dilakukan di Model Manager setelah deployment?
  a: Melihat pemakaian dan statistik, mengedit model di bawah sebuah prediksi, membuat template akurasi, dan memberi skor record secara massal.
---
Deployment adalah langkah terakhir dan terpendek. Kumpulkan jawaban Anda sebelum membuka wizard, dan periksa data serta metrik model dulu.

- Apa nama prediksinya?
- Apakah ia masuk ke objek Salesforce, atau dipakai di luar objek, di dataflow atau lewat API?
- Model mana yang dipakainya?
- Field mana di objek itu yang milik tiap kolom di model?
- Ada satu model, atau satu per segment, misalnya satu per wilayah?
- Apakah Anda ingin menyimpan skor di field?
- Kapan record selesai? Opportunity yang sudah ditutup tidak butuh prediksi lagi.

Jawaban terakhir mudah terlupa. Ia menghentikan scoring yang sia-sia, dan memungkinkan Anda membandingkan prediksi dengan hasil nyata nanti.

Sesudahnya Anda memantau prediksi di Model Manager. Di sana Anda melihat pemakaian, mengedit model, memeriksa akurasi, dan memberi skor record secara massal.
