---
title: 'Setelah model pertama: refresh, kode R, model sendiri'
nav: Refresh dan ekspor
description: Apa yang terjadi saat dataset berubah, cara membawa kode model ke R, dan cara data scientist membawa modelnya sendiri ke Salesforce.
lang: id
section: stories
number: 19
slug: what-to-do-after-the-first-model
icon: refresh-cw
permalink: "/id/stories/what-to-do-after-the-first-model/"
video: N1Z7GYS16Ug
start: 2075.5
end: 2204.0
moments:
- at: 2075
  label: Dataset sudah berubah
- at: 2115
  label: Berlatih dengan data yang Anda kenal
- at: 2141
  label: Model ya atau tidak lebih sulit
- at: 2157
  label: Salin kode R
- at: 2170
  label: Bawa model Anda sendiri
questions:
- q: Bisakah Anda memakai model yang dilatih di Python di Salesforce?
  a: Bisa. Model yang dibuat dengan alat yang didukung, seperti TensorFlow atau scikit-learn, bisa di-upload di Model Manager dan di-deploy. Periksa dulu versi yang didukung.
- q: Dataset mendapat baris baru setiap hari. Apakah model belajar darinya sendiri?
  a: Tidak hanya karena datasetnya berubah. Model menyimpan yang sudah dipelajari sampai dilatih lagi, oleh Anda atau oleh refresh terjadwal di Model Manager.
links:
- title: 'Trailhead: Deploy a Model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Model adalah potret data pada hari Anda melatihnya. Saat membukanya seminggu kemudian, sebuah pesan mungkin memberi tahu bahwa dataset sudah berubah. Refresh, lalu bandingkan metriknya seperti versi baru lainnya.

Untuk model yang sudah di-deploy, Anda juga bisa mengatur refresh otomatis di Model Manager.

Dua opsi berguna kalau Anda bekerja dengan data scientist:

- **Salin kode model.** Layar di video menawarkan kode R. Rekan bisa menjalankannya di tempat lain dan memeriksa hasilnya.
- **Pakai model mereka.** Pada 2021 ini masih beta. Sekarang Anda bisa meng-upload model yang dibuat dengan TensorFlow atau scikit-learn dan deploy seperti model sendiri.

Langkah terbaik berikutnya adalah latihan. Ambil dataset dari pekerjaan Anda dan habiskan sebagian besar waktu pada chart yang menjelaskan mengapa sebuah grup lebih baik atau lebih buruk. Kalau outcome Anda ya atau tidak, sisihkan waktu lebih, karena Anda juga harus memilih threshold.
