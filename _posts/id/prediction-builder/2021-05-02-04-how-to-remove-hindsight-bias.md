---
title: Buang field penyebab bias di prediksi
description: Pertahankan sebagian besar field, tetapi buang yang baru diisi setelah hasilnya diketahui. Field denda telat akan membuat model tampak sempurna tapi tak berguna.
lang: id
section: prediction-builder
number: 4
slug: how-to-remove-hindsight-bias
nav: Field dan hindsight bias
icon: scale
permalink: "/id/prediction-builder/how-to-remove-hindsight-bias/"
video: xnCiaQRCIX8
start: 391.4
end: 488.5
moments:
- at: 391
  label: Semua field dipakai di awal
- at: 414
  label: Kapan membuang field
- at: 424
  label: Data pribadi dan bias yang tidak diinginkan
- at: 441
  label: Contoh denda telat
questions:
- q: Apa itu hindsight bias di prediksi?
  a: Model memakai field yang baru diisi setelah hasilnya diketahui. Ia tampak sangat akurat pada record lama tetapi gagal pada record baru, yang field-nya masih kosong.
- q: Bagaimana mengenali field yang membocorkan jawaban?
  a: 'Kualitasnya terlalu bagus untuk jadi kenyataan, atau satu field berdampak jauh lebih besar daripada yang lain. Tanyakan kapan field itu mendapat nilainya: sebelum hasil atau sesudahnya.'
- q: Apakah cukup membuang field sensitif seperti usia?
  a: Tidak. Field lain bisa menggantikannya, misalnya kode pos untuk pendapatan atau asal. Periksa juga field terkait, dan lihat hasil untuk tiap kelompok.
links:
- title: 'Trailhead: deteksi dan cegah bias di model'
  url: https://trailhead.salesforce.com/content/learn/modules/ethical-model-development-in-einstein-discovery-quick-look/use-einstein-discovery-to-detect-and-prevent-bias-in-models
---
Awalnya, setiap field di objek dipilih. Itu awal yang bagus, karena sering Anda tidak tahu field mana yang penting. Buang field hanya kalau ada alasan. Ada dua yang utama.

**Informasi yang tidak adil atau pribadi.** Keluarkan data pribadi dan field yang bisa memperlakukan sekelompok orang secara tidak adil.

**Informasi dari masa depan.** Yang ini mudah terlewat. Objek invoice punya field denda telat. Denda ditambahkan hanya setelah pembayaran telat. Jadi di record lama, "punya denda telat" selalu berarti "dulu telat". Model akan langsung menemukannya dan tampak hampir sempurna. Tetapi invoice baru belum pernah punya denda telat, jadi skornya tidak bernilai apa pun.

Untuk tiap field, ajukan satu pertanyaan: apakah nilai ini sudah ada pada saat saya menginginkan prediksi? Kalau belum, keluarkan.

Contoh umum adalah alasan penutupan, tanggal pembayaran, catatan pembatalan, atau jumlah akhir yang diisi seseorang di akhir.
