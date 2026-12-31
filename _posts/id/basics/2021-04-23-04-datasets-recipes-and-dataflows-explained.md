---
title: Dataset, recipe, dataflow, dan data sync
description: Data sync menyalin data, recipe dan dataflow mengolahnya, dan dataset menyimpannya untuk query cepat. Pelajari mengapa pekerjaan baru sebaiknya memakai recipe.
lang: id
section: basics
number: 4
slug: datasets-recipes-and-dataflows-explained
nav: Dataset dan recipe
icon: database
permalink: "/id/basics/datasets-recipes-and-dataflows-explained/"
video: aPwndqsmaGk
start: 662.1
end: 793.0
moments:
- at: 662
  label: 'Lapisan data: simpan dan siapkan'
- at: 687
  label: Data sync memasukkan data
- at: 726
  label: Dataflow dan recipe menyiapkannya
- at: 769
  label: Dataset menyimpannya
questions:
- q: Apa perbedaan dataflow dan recipe?
  a: Keduanya menyiapkan data dan membuat dataset. Dataflow adalah alat yang lebih lama. Recipe bersifat visual dan menampilkan pratinjau data di tiap langkah, jadi pakai recipe untuk pekerjaan baru.
- q: Apa itu data sync dan mengapa dipakai?
  a: Data sync menyalin objek Salesforce dan data luar ke CRM Analytics sebelum recipe berjalan. Beberapa recipe bisa memakai salinan yang sama, dan incremental sync hanya mengambil yang berubah.
links:
- title: 'Trailhead: integrasi data untuk CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_beginning_the_data_journey
---
Produk ini punya tiga lapisan: data, desain, dan kecerdasan. Bagian ini membahas lapisan data, sesuai urutan pergerakan datanya.

1. **Data sync** menyalin objek dan tabel luar ke area sementara. Untuk objek Salesforce, Anda bisa menambah filter dan memakai incremental sync supaya hanya perubahan yang dimuat.
2. **Dataflow dan recipe** menggabungkan tabel hasil sync, menghitung field baru, dan menulis hasilnya.
3. **Dataset** menyimpan hasil itu dalam bentuk yang dirancang untuk query cepat pada banyak baris. Setiap chart yang Anda buat membaca dari dataset.
4. **Monitor** menunjukkan apakah tiap job berhasil atau gagal.

Dataflow lahir lebih dulu, dan editornya sulit bagi pemula. Recipe melakukan pekerjaan serupa di kanvas visual, dan Salesforce sekarang fokus ke sana. Pelajari recipe dulu, lalu belajar membaca dataflow karena org lama masih menjalankannya.

Satu hal yang sering membingungkan: data hasil sync bukan dataset. Anda belum bisa membuat chart darinya sebelum recipe atau dataflow mengubahnya menjadi dataset.
