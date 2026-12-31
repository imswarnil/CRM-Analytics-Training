---
title: Bangun prediksi dan baca scorecard-nya
description: 'Beri nama field penyimpan skor, bangun prediksinya, dan periksa scorecard: kualitasnya dan field yang paling memengaruhi hasil.'
lang: id
section: prediction-builder
number: 5
slug: how-to-read-the-scorecard
nav: Bangun dan baca scorecard
icon: list-checks
permalink: "/id/prediction-builder/how-to-read-the-scorecard/"
video: xnCiaQRCIX8
start: 489.2
end: 650.8
moments:
- at: 489
  label: Field yang menyimpan skor
- at: 511
  label: Arti angkanya
- at: 529
  label: Tinjau dan bangun
- at: 575
  label: Buka scorecard
- at: 612
  label: Field mana yang paling penting
questions:
- q: Apa arti skor 80 pada prediksi ya atau tidak?
  a: Model melihat peluang 80 persen bahwa jawabannya ya. Itu probabilitas, bukan janji, jadi sebagian record berskor tinggi tetap akan berakhir tidak.
- q: Kualitas prediksi mendekati 100. Apakah itu bagus?
  a: Curigalah. Sering kali artinya sebuah field membocorkan jawaban. Lihat prediktor terkuat dan buang yang nilainya didapat setelah hasil.
---
Langkah terakhir di setup meminta label field. Einstein membuat custom field baru di objek dan menulis skornya di sana. Untuk pertanyaan ya atau tidak, skornya angka dari 0 sampai 100: peluang jawabannya ya.

Periksa halaman ringkasan, lalu bangun. Proses belajar butuh beberapa menit sampai beberapa jam, tergantung banyaknya data. Belum ada yang diberi skor.

Scorecard menjawab dua pertanyaan:

1. **Seberapa bagus?** Sebuah dial menampilkan kualitas yang diharapkan. Terlalu rendah berarti data tidak menjelaskan hasil dengan baik. Sangat tinggi sering berarti sebuah field membocorkan jawaban.
2. **Apa yang dipelajari?** Tab predictors mendaftar field dengan pengaruh terbesar. Di contoh, pelanggan yang pernah telat cenderung mengulanginya, dan membayar dengan kartu kredit lebih terkait dengan keterlambatan daripada transfer bank.

Tunjukkan prediktor ke orang yang paham bisnisnya sebelum Anda menyalakannya.
