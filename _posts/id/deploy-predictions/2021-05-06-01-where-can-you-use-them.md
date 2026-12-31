---
title: Di mana prediksi Einstein Discovery bisa dipakai?
nav: Tiga tempat memakainya
description: 'Jalur dari data ke prediksi yang di-deploy, dan tiga tempat tujuannya: objek Salesforce, dataset CRM Analytics, atau sistem lain lewat API.'
lang: id
section: deploy-predictions
number: 1
slug: where-can-you-use-them
icon: workflow
permalink: "/id/deploy-predictions/where-can-you-use-them/"
video: yS1hQtdjGr4
start: 42.9
end: 221.0
moments:
- at: 42
  label: Gabungkan data ke satu dataset
- at: 105
  label: Lihat dulu sebelum melatih
- at: 143
  label: Prediksi adalah wadah bernama
- at: 167
  label: Di record Salesforce
- at: 181
  label: Lewat API atau ke dataset
- at: 208
  label: Lebih dari sekadar skor
questions:
- q: Kapan Anda memberi skor pada dataset, bukan objek Salesforce?
  a: Saat orang butuh banyak prediksi dalam satu dashboard, saat datanya tidak ada di objek Salesforce, atau saat Anda ingin menguji model diam-diam sebelum pengguna melihatnya.
- q: Apa yang diberikan prediksi selain skor?
  a: Alasan utama skornya, dan saran perubahan pada field yang bisa dipengaruhi pengguna. Seberapa banyak yang Anda dapat tergantung di mana prediksi dipakai.
links:
- title: 'Trailhead: prediksi dan perbaiki outcome'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
Pekerjaan sebelum deployment mengikuti jalur tetap. Bawa data dari Salesforce atau tempat lain, gabungkan ke satu dataset, lihat di lens, dan latih model. Anda bisa berakhir dengan beberapa, misalnya satu per wilayah atau satu untuk deal besar dan satu untuk deal kecil.

Untuk memakainya Anda membuat **prediction**. Anggap sebagai kotak bernama. Salesforce memanggil kotaknya, dan model ada di dalamnya. Anda bisa mengganti model nanti tanpa mengubah halaman yang menampilkannya.

Prediksi bisa dipakai di tiga tempat:

1. **Objek Salesforce.** Pengguna melihat kartu di record page, dan skornya bisa disimpan di field.
2. **Dataset.** Sebuah job menambahkan skor ke tiap baris, siap untuk dashboard.
3. **Sistem lain.** Ia mengirim nilai lewat API dan mendapat prediksi kembali.

Putuskan ini sejak awal. Tempatnya menentukan field mana yang tersedia saat skor dihitung, dan hanya field itu yang sebaiknya dibutuhkan model Anda.
