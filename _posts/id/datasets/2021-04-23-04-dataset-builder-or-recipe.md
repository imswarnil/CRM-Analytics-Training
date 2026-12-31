---
title: 'Dataset builder atau recipe: rencanakan dataset Anda'
nav: Rencanakan objek utama
description: Pilih antara dataset builder dan recipe, lalu tentukan objek yang menjadi pokok dataset. Pilihan pertama itu menentukan arti setiap baris.
lang: id
section: datasets
number: 4
slug: dataset-builder-or-recipe
icon: git-branch
permalink: "/id/datasets/dataset-builder-or-recipe/"
video: "-0mp2mUjyVI"
start: 703.6
end: 943.6
moments:
- at: 703
  label: Dua alat untuk data Salesforce
- at: 748
  label: Yang dikerjakan builder untuk Anda
- at: 789
  label: Mulai dari pertanyaan bisnis
- at: 857
  label: Pilih objek awal
- at: 901
  label: Mengapa akun tidak bisa menjangkau opportunity
questions:
- q: Objek mana yang Anda pilih pertama saat membuat dataset?
  a: Objek yang menjadi pokok dataset, pada tingkat detail terendah yang Anda butuhkan. Untuk pertanyaan soal opportunity, mulai dari Opportunity, lalu lookup ke Account dan User.
- q: Apa yang dilakukan dataset builder yang tidak dilakukan recipe?
  a: Builder membaca relasi di Salesforce dan menawarkan objek induk dengan key yang sudah cocok. Langkahnya ditulis ke dataflow. Di recipe, Anda memilih objek dan memeriksa key join sendiri.
---
Ada dua alat untuk menggabungkan objek Salesforce. **Dataset builder** mengenal relasi di org Anda dan menyarankan objek berikutnya, lalu menyimpan langkahnya di dataflow. **Recipe** adalah kanvas visual tempat Anda memilih objek dan menentukan cara menghubungkannya. Pekerjaan baru sebaiknya dibuat di recipe, tetapi builder cara yang bagus untuk memahami hubungan antarobjek.

Alat mana pun yang dipakai, rencanakan dulu. Tulis pertanyaan yang diajukan orang: berapa yang ditutup tiap pemilik, di industri apa, di provinsi mana? Pertanyaan itu memberi tahu Anda subjek dan field-nya.

Lalu pilih objek utama, yaitu hal yang diwakili satu baris. Untuk pertanyaan penjualan, itu opportunity. Dari sana Anda lookup ke akun dan pemiliknya, karena setiap opportunity punya masing-masing satu.

Memulai dari ujung yang salah adalah kesalahan klasik. Akun berada di atas opportunity-nya, jadi lookup dari akun tidak bisa membawa semuanya. Pilih objek paling bawah dulu, lalu naik.
