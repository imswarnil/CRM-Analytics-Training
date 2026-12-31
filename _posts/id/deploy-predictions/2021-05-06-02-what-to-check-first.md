---
title: Checklist sebelum deploy model Einstein Discovery
nav: Checklist pra-deployment
description: 'Periksa tingkat baris, outlier, field yang bocor, dan metrik dulu. Lalu kumpulkan jawaban yang diminta wizard deployment: objek, field, end state.'
lang: id
section: deploy-predictions
number: 2
slug: what-to-check-first
icon: clipboard-check
permalink: "/id/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 221
end: 555
moments:
- at: 235
  label: Field yang Anda siapkan di data
- at: 309
  label: Satu baris mewakili apa
- at: 348
  label: Outlier pada ukuran deal
- at: 397
  label: Field yang membocorkan jawaban
- at: 462
  label: Apa yang diminta deployment
- at: 501
  label: End state sebuah record
questions:
- q: Kesalahan apa yang harus disingkirkan sebelum deploy model?
  a: Tingkat baris yang salah, field yang diisi setelah hasil, nilai ekstrem, dan metrik yang tidak pernah diperiksa. Semuanya lebih murah diperbaiki sebelum pengguna melihat skor.
- q: Informasi apa yang harus siap untuk deployment itu sendiri?
  a: Objeknya, field untuk tiap variabel model, segment bila ada, field yang bisa diubah pengguna, dan aturan yang menyatakan kapan record selesai.
---
Deployment butuh beberapa menit. Pemeriksaan sebelumnya menentukan apakah prediksinya bermutu.

**Datanya**

- Satu baris harus satu hal yang diprediksi. Untuk churn itu satu pelanggan, untuk deal satu opportunity.
- Lihat nilai ekstrem. Kalau kebanyakan deal antara 100.000 dan 1 juta, deal 3 juta itu tidak biasa.
- Buang field yang berisi jawaban, seperti alasan churn.
- Bandingkan metrik versi-versi Anda, dan pilih satu.

**Deployment**

- Objek mana yang mendapat prediksi, atau tidak ada?
- Field mana di objek itu yang milik tiap kolom di model?
- Ada satu model, atau satu per segment?
- Apakah Anda ingin menyimpan skor di field?
- Kapan record selesai? Opportunity yang sudah ditutup tidak butuh prediksi lagi.

Jawaban terakhir mudah terlupa. Ia menghentikan scoring yang sia-sia, dan memungkinkan Anda membandingkan prediksi dengan hasil nyata nanti.

Sesudahnya Anda memantau prediksi di Model Manager.
