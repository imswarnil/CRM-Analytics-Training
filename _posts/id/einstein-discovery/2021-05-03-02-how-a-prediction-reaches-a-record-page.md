---
title: Cara prediksi sampai ke record page Salesforce
nav: Dari data ke record page
description: Ikuti jalur dari dataset ke model sampai skor di halaman akun, dengan alasan skornya dan apa yang bisa dilakukan pengguna untuk memperbaikinya.
lang: id
section: einstein-discovery
number: 2
slug: how-a-prediction-reaches-a-record-page
icon: panel-right
permalink: "/id/einstein-discovery/how-a-prediction-reaches-a-record-page/"
video: R1xLX3gdl0Q
start: 332.2
end: 592.0
moments:
- at: 332
  label: Bagian dari CRM Analytics
- at: 359
  label: Deploy, atau beri skor sebuah dataset
- at: 389
  label: Campur data Salesforce dan data luar
- at: 426
  label: Apa yang dilihat pengguna
- at: 482
  label: Skor dan penyebabnya
- at: 545
  label: Pakai modelnya
questions:
- q: Mengapa menampilkan alasan di sebelah skor prediksi?
  a: Angka saja sulit dipercaya dan tidak memberi langkah berikutnya. Alasan teratas dan saran perbaikan memberi tahu pengguna apa yang harus diubah pada record ini.
- q: Di mana model Einstein Discovery yang sudah di-deploy bisa dipakai?
  a: Di Lightning record page, di recipe yang memberi skor seluruh dataset, di otomasi seperti flow, di Tableau, dan di sistem lain lewat API.
links:
- title: 'Trailhead: Deploy a Model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Einstein Discovery adalah satu lapisan CRM Analytics, bukan sistem terpisah. Jalurnya seperti ini:

1. Bawa data ke dataset, dari Salesforce, dari luar, atau keduanya.
2. Siapkan: gabungkan sumber dan tambahkan field yang Anda butuhkan.
3. Bangun story, yang punya model di belakangnya.
4. Deploy model sebagai prediksi.
5. Tampilkan hasilnya di tempat orang bekerja, atau tulis skor kembali ke dataset.

Sekarang lihat dari sisi pengguna. Seorang sales rep membuka akun. Di sebelah field dan dashboard ada skor, misalnya 77, dengan penyebab utamanya dan beberapa cara memperbaikinya.

Beginilah pengetahuan ahli dibagikan. Rep baru melihat petunjuk yang dulu hanya bisa diberikan rekan berpengalaman, dan bisa bertindak tanpa mengirim email lalu menunggu.

Bagian yang paling sering gagal adalah langkah terakhir. Model bagus yang tidak pernah sampai ke halaman, daftar, atau proses tidak mengubah apa pun, jadi rencanakan di mana skor muncul sebelum mulai membangun.
