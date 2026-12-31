---
title: Apa itu dataset?
nav: Apa itu dataset?
description: Dataset adalah salinan record terkait yang dipadatkan, dibuat untuk menjawab pertanyaan dengan cepat. Lihat isinya dan mengapa dibuat sebelum dashboard apa pun.
lang: id
section: datasets
number: 1
slug: what-is-a-dataset
icon: table-2
permalink: "/id/datasets/what-is-a-dataset/"
video: "-0mp2mUjyVI"
start: 3.7
end: 114.4
moments:
- at: 3
  label: Mengapa data disalin lebih dulu
- at: 46
  label: Objek terkait di satu tempat
- at: 90
  label: Cara data disimpan
questions:
- q: Apa itu dataset di CRM Analytics?
  a: Salinan data yang tersimpan dan sudah didenormalisasi, sering dari beberapa objek terkait. Data dipadatkan dan diindeks supaya lens dan dashboard bisa meng-query banyak baris dengan cepat.
- q: Apakah dataset menampilkan data Salesforce secara langsung?
  a: Tidak. Dataset menampilkan data dari run terakhir recipe atau dataflow yang membangunnya. Pakai koneksi live atau query Salesforce langsung kalau widget butuh record terkini.
---
Dataset adalah tempat CRM Analytics menyimpan data di balik chart Anda. Setiap kali orang membuka dashboard, yang dibaca adalah salinan yang sudah disiapkan ini, bukan record Salesforce.

Satu dataset biasanya melayani satu subjek. Ambil contoh opportunity: setiap baris berisi opportunity, dan di sebelahnya Anda menyimpan detail dari objek terkait, seperti nama akun, industrinya, dan pemiliknya. Salesforce menyimpan semua itu di tiga tabel. Dataset menaruhnya berdampingan, jadi chart bisa mengelompokkan jumlah berdasarkan industri tanpa perlu join apa pun.

Penyimpanannya dipadatkan dan diindeks, karena itu data dalam volume besar tetap dijawab dengan cepat. Anda tidak perlu tahu cara kerja di dalamnya untuk memakainya.

Koneksi live dan query langsung juga tersedia, untuk widget yang harus menampilkan keadaan saat ini. Untuk sebagian besar pekerjaan, Anda akan membuat dataset.

Yang perlu diingat: ini salinan. Kalau sebuah angka terlihat lama, periksa kapan dataset terakhir diperbarui sebelum meragukan chart-nya.
