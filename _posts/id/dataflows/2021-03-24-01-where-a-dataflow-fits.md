---
title: Di mana posisi dataflow
description: Dataset bisa berasal dari laporan, data sync, file CSV, atau API. Lihat posisi dataflow di antaranya dan mengapa urutan jadwal Anda penting.
lang: id
section: dataflows
number: 1
slug: where-a-dataflow-fits
nav: Posisi dataflow
icon: map
permalink: "/id/dataflows/where-a-dataflow-fits/"
video: fiVVRLc58Yw
start: 23.0
end: 204.8
moments:
- at: 23
  label: Peta semua sumber data
- at: 84
  label: Data sync dan connected object
- at: 125
  label: File CSV dan unggahan API
- at: 149
  label: Recipe atau dataflow setelah dimuat
- at: 191
  label: Tiga jadwal yang harus berurutan
questions:
- q: Data sync, dataflow, dan recipe semuanya berjalan tiap malam. Dalam urutan apa?
  a: Data sync dulu, lalu dataflow atau recipe yang membaca objek hasil sync, lalu apa pun yang membaca dataset buatannya. Kalau urutannya salah, job selesai tanpa error tetapi bekerja dengan data kemarin.
- q: Apakah setiap dataset berasal dari dataflow atau recipe?
  a: Tidak. Unggahan CSV, tren laporan Salesforce, dan External Data API masing-masing bisa membuat dataset secara langsung.
links:
- title: 'Trailhead: mengekstrak data Salesforce ke CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Data bisa sampai ke dataset lewat empat jalan umum:

- Laporan Salesforce yang dibuat tren sesuai jadwal. Ia menulis langsung ke dataset.
- Objek Salesforce, atau sistem luar dengan konektor. Data sync menyalinnya dulu, lalu dataflow atau recipe membaca salinannya.
- File CSV yang Anda unggah manual.
- Alat ETL atau kode Anda sendiri yang mengirim data lewat API.

Setelah datanya masuk, recipe atau dataflow bisa menggabungkannya. Dataflow juga bisa menambah field saat dataset dibangun.

Bagian yang sering dilupakan adalah waktu. Sync, dataflow, dan recipe punya jadwal masing-masing. Kalau dataflow mulai sebelum sync selesai, tidak ada yang gagal, tetapi pengguna melihat angka lama. Beri jarak waktu yang cukup, atau jadwalkan job untuk mulai saat yang sebelumnya selesai.

Untuk pekerjaan baru, lihat recipe dulu. Banyak org masih menjalankan dataflow, jadi Anda harus bisa membaca dan memperbaikinya.
