---
title: Bertanya dengan kata-kata biasa
nav: Tanya dengan kata biasa
description: Ketik pertanyaan seperti "amount by industry" dan dapatkan chart. Pelajari pengaturan yang perlu dinyalakan dan cara menyusun pertanyaan agar berhasil.
lang: id
section: explore-data
number: 6
slug: how-to-ask-questions-in-plain-words
icon: message-circle-question-mark
permalink: "/id/explore-data/how-to-ask-questions-in-plain-words/"
video: G3NLtd5A1VM
start: 890.5
end: 996.2
moments:
- at: 890
  label: Mengapa pertanyaan ketik penting
- at: 919
  label: Pengaturan di baliknya
- at: 945
  label: Sebut measure lebih dulu
- at: 970
  label: Warna ikut terbawa
questions:
- q: Kotak untuk mengetik pertanyaan tidak ada di lens. Apa yang Anda periksa?
  a: Periksa apakah Enable Conversational Exploration sudah dinyalakan di pengaturan Analytics di Setup.
- q: Bagaimana menyiapkan dataset supaya pertanyaan yang diketik berjalan baik?
  a: Beri field nama yang dipakai orang saat berbicara, misalnya Account Name atau Industry, dan sembunyikan field yang tidak perlu. Sarannya jadi lebih mudah dipahami.
links:
- title: 'Trailhead: membuat dashboard dengan query percakapan'
  url: https://trailhead.salesforce.com/content/learn/projects/quick-start-einstein-analytics/create-a-dashboard-and-query
---
Anda bisa mengetik pertanyaan dan membiarkan lens membuat chart-nya. Salesforce menyebutnya conversational exploration. Ini membantu orang yang tidak tahu tombol mana yang mengelompokkan data.

Admin menyalakannya sekali, di Setup pada pengaturan Analytics.

Lalu buka dataset dan ketik. Mulai dari measure, lalu sebutkan cara memecahnya:

- `amount by industry`
- pertanyaan yang sama dengan tipe akun sebagai pengelompokan kedua

Saat Anda mengetik, muncul saran. Pilih yang menyebut field yang tepat, karena "industry" bisa ada di lebih dari satu objek. Chart langsung berubah, dan dari situ Anda bisa lanjut dengan alat lens biasa.

Label dan warna yang Anda atur di panel Fields juga dipakai di sini. Itu alasan bagus untuk mengerjakannya lebih dulu: orang mengetik "rep name", bukan `OwnerId.Name`.

Kalau jawabannya terlihat aneh, baca apa yang menurut chart sedang diukurnya. Penyebab biasanya adalah field mirip yang terpilih dari saran, bukan perhitungan yang salah.
