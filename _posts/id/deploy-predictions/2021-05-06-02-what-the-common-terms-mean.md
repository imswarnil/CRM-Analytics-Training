---
title: 'Istilah Einstein Discovery: grain, binning, leakage, dll.'
nav: Istilah penting
description: 'Kata-kata yang Anda temui sebelum deploy model: data prep, grain, binning, outlier, data leakage, collinearity, dan koefisien, dalam bahasa sederhana.'
lang: id
section: deploy-predictions
number: 2
slug: what-the-common-terms-mean
icon: book-open
permalink: "/id/deploy-predictions/what-the-common-terms-mean/"
video: yS1hQtdjGr4
start: 220.9
end: 460.2
moments:
- at: 220
  label: Field yang Anda siapkan di data
- at: 286
  label: Story dan variabelnya
- at: 309
  label: Binning dan tingkat baris
- at: 348
  label: Outlier pada ukuran deal
- at: 397
  label: Field yang membocorkan jawaban
- at: 440
  label: Apa itu koefisien
questions:
- q: Kesalahan apa yang harus disingkirkan sebelum deploy model?
  a: Tingkat baris yang salah, field yang diisi setelah hasil, nilai ekstrem, dan metrik yang tidak pernah diperiksa. Semuanya lebih murah diperbaiki sebelum pengguna melihat skor.
- q: Apa itu data leakage?
  a: Sebuah field berisi jawabannya, atau diisi hanya karena hasilnya sudah terjadi, seperti alasan churn. Model tampak sangat bagus saat training dan gagal pada record yang masih terbuka.
---
Pelajari kata-kata ini sebelum deploy. Kata-kata ini juga membantu Anda memeriksa apakah modelnya siap.

**Data prep.** Anda membangun dataset dengan dataflow atau recipe: formula, flag, dan sumber gabungan. Ini butuh waktu, jadi rencanakan.

**Variabel.** Outcome adalah yang ingin Anda maksimalkan atau minimalkan. Variabel input adalah tanggal, angka, dan kategori teks.

**Binning.** Angka dikelompokkan ke dalam bucket. Anda bisa mengubah bucket-nya.

**Grain.** Apa yang diwakili satu baris. Untuk memprediksi churn, satu baris adalah satu account. Untuk deal, satu baris adalah satu opportunity.

**Outlier.** Nilai yang tidak biasa, seperti deal 3 juta saat sebagian besar jauh di bawah 1 juta.

**Data leakage.** Field yang membocorkan jawaban, seperti alasan churn. Buang.

**Koefisien.** Pengaruh positif atau negatif tiap nilai terhadap outcome.

**Validasi K-fold.** Data dibagi menjadi empat bagian untuk menguji model. Lihat metriknya sebelum menerima model.
