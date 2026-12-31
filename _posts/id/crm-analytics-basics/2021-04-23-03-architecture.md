---
title: "Arsitektur CRM Analytics: alur datanya"
description: "Data datang dari objek Salesforce, konektor, file CSV, atau API, disiapkan, lalu mengisi dataset dan dashboard. Koneksi live bisa tanpa menyalin data."
lang: id
section: crm-analytics-basics
number: 3
slug: architecture
nav: "Arsitektur dan alur data"
icon: network
permalink: /id/crm-analytics-basics/architecture/
video: "aPwndqsmaGk"
start: 515
end: 662
moments:
  - at: 515
    label: "Cara memasukkan data"
  - at: 581
    label: "Koneksi live dan output"
  - at: 628
    label: "Mengapa org Anda tidak melambat"
questions:
  - q: "Bagaimana data masuk ke CRM Analytics?"
    a: "Lewat koneksi Salesforce lokal, konektor ke cloud lain, unggahan CSV, atau External Data API yang juga bisa dipakai alat ETL."
  - q: "Apa itu live dataset?"
    a: "Live dataset menjalankan query langsung ke sumber luar seperti Snowflake tanpa menyalin baris. Gunakan saat data terlalu besar untuk disalin atau harus selalu terkini."
---
CRM Analytics berjalan di samping org Salesforce Anda, di cloud yang sama. Data bisa masuk lewat beberapa cara:

- Koneksi lokal bawaan membaca objek Salesforce standar dan kustom.
- Konektor membaca cloud Salesforce lain dan sistem cloud lainnya.
- Anda bisa mengunggah file CSV.
- Alat ETL atau kode API buatan sendiri bisa mengirim data ke dalamnya.

Data masuk ke lapisan persiapan. Di sana Anda menggabungkan sumber, menambah field hasil perhitungan, dan menyimpan dataset. Dashboard, story, dan prediksi dibangun di atas dataset itu.

Menyalin bukan satu-satunya pilihan. Koneksi live menjalankan query langsung ke sumber seperti Snowflake tanpa menyimpan barisnya. Koneksi output bekerja ke arah sebaliknya dan mengirim data yang sudah siap ke luar, misalnya ke Amazon S3 atau Snowflake.

Banyak orang khawatir query berat akan memperlambat Salesforce. Itu tidak terjadi, karena analitik berjalan di perangkat kerasnya sendiri, terpisah dari database yang menyimpan record Anda.
