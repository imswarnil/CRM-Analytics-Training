---
title: Gabungkan data CSV dengan data Salesforce di recipe
nav: Tambahkan data CSV ke dataset
description: Gabungkan CSV yang diunggah dengan dataset opportunity di recipe baru, pertahankan satu baris per opportunity, dan tulis hasilnya ke dataset baru.
lang: id
section: datasets
number: 10
slug: how-to-join-csv-data-to-salesforce
icon: file-plus-2
permalink: "/id/datasets/how-to-join-csv-data-to-salesforce/"
video: "-0mp2mUjyVI"
start: 2335.9
end: 2576.8
moments:
- at: 2335
  label: Dua dataset, satu tujuan
- at: 2368
  label: Recipe baru atau pakai yang ada
- at: 2413
  label: Pilih kedua dataset
- at: 2501
  label: Taruh Salesforce di kiri
- at: 2529
  label: Tambahkan output
questions:
- q: Bagaimana menggabungkan file dari luar dengan data Salesforce?
  a: Unggah atau hubungkan file-nya, lalu join dengan data Salesforce di recipe memakai key bersama, dengan data Salesforce di kiri. ID adalah key yang lebih aman daripada nama.
- q: Setelah join dengan CSV, sebagian baris tidak punya jumlah dari luar. Apa yang diperiksa?
  a: 'Cari key yang tidak persis cocok: spasi berlebih, beda huruf besar kecil, nama yang berubah, atau ID 15 dan 18 karakter. Bersihkan key di recipe sebelum join.'
---
Anda punya opportunity dari Salesforce dan jumlah tagihan dari file CSV. Recipe pendek bisa menyatukannya.

1. Buat recipe dan pilih kedua dataset sebagai input.
2. Taruh dataset opportunity di kiri, supaya setiap opportunity tetap muncul tepat sekali.
3. Join data CSV dengan lookup pada field yang dimiliki kedua sisi.
4. Terapkan, tambahkan node output, dan beri dataset baru nama yang jelas.
5. Simpan dan jalankan.

Hasilnya memuat jumlah dari Salesforce dan jumlah dari luar dalam satu baris, siap dibandingkan.

Anda tidak selalu perlu recipe baru. Recipe yang sudah ada bisa menerima CSV sebagai satu input tambahan, dan makin sedikit recipe berarti makin sedikit yang harus dijadwalkan dan diperbaiki.

Dua kebiasaan ini menghindarkan masalah. Beri nama dataset yang mudah dibedakan. Beberapa dataset dengan label hampir sama membuat orang mudah salah pilih. Dan periksa key-nya: nama bisa berubah dan berulang, jadi minta sistem lain menyimpan ID Salesforce kalau bisa.
