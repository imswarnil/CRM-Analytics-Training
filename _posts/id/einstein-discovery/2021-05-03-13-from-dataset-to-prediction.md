---
title: 'Dari dataset ke prediksi: bagian dan urutannya'
nav: Dari dataset ke prediksi
description: 'Dataset, recipe, story, model, dan prediksi: lihat fungsi tiap bagian, cara terhubungnya, dan di mana Anda bisa memakai prediksi jadi.'
lang: id
section: einstein-discovery
number: 13
slug: from-dataset-to-prediction
icon: workflow
permalink: "/id/einstein-discovery/from-dataset-to-prediction/"
video: 8j8znCSR_SU
start: 1576.6
end: 1789.7
moments:
- at: 1576
  label: Bagian yang sudah Anda kenal
- at: 1621
  label: Jelajahi data dulu
- at: 1639
  label: Story punya model di belakangnya
- at: 1658
  label: Beberapa story pada satu dataset
- at: 1679
  label: Deploy di bawah sebuah prediksi
- at: 1743
  label: Beri skor seluruh dataset
questions:
- q: Bisakah satu prediksi memakai lebih dari satu model?
  a: Bisa. Anda deploy beberapa model di bawah prediksi yang sama dan memberi tiap model sebuah filter, misalnya satu model per wilayah. Tiap record diberi skor oleh model yang cocok.
- q: Apa yang dikirim dan diterima sistem luar saat memanggil prediction API?
  a: Ia mengirim ID prediksi dan nilai input record. Ia mendapat skor dan, kalau diminta, alasan utama serta saran perbaikan.
links:
- title: 'Trailhead: Deploy a Model'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Einstein Discovery memakai bagian yang sama dengan CRM Analytics lainnya dan menambah beberapa miliknya sendiri.

1. **Dataset.** Semuanya mulai di sini. Story tidak bisa membaca objek Salesforce secara langsung.
2. **Recipe.** Menggabungkan data dan menambah field seperti durasi dan flag.
3. **Lens.** Lihat datanya sebelum lanjut. Bagaimana sebaran nilainya?
4. **Story.** Chart dan penjelasan yang Anda baca. Di belakangnya ada model dengan angka kualitas.
5. **Prediction.** Bentuk yang sudah di-deploy dan bisa dipanggil alat lain.

Satu dataset bisa punya banyak story. Filter satu untuk stage awal dan satu untuk stage akhir, atau buat satu untuk tiap wilayah. Anda bisa menyatukannya di bawah satu prediksi, jadi pengguna melihat satu skor.

Prediksi jadi bisa muncul di halaman Lightning, menjawab panggilan API, menambah kolom prediksi ke dataset di recipe, atau bekerja di dalam Tableau.

Jangan mencampuradukkan story dengan prediksi. Kalau Anda memperbaiki story, pengguna tidak melihat perubahan sampai Anda deploy model barunya.
