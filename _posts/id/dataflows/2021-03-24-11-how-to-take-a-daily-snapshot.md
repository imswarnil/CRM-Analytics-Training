---
title: Snapshot dataset setiap hari dengan dataflow
description: Salesforce hanya menampilkan nilai hari ini. Pakai dataflow terjadwal terpisah yang meng-append dataset harian ke dataset tren, supaya riwayat bisa dilaporkan.
lang: id
section: dataflows
number: 11
slug: how-to-take-a-daily-snapshot
nav: Snapshot harian dataset
icon: camera
permalink: "/id/dataflows/how-to-take-a-daily-snapshot/"
video: RMf50gmKnng
start: 579.1
end: 926.1
moments:
- at: 579
  label: Idenya dan opsi yang lebih mudah
- at: 624
  label: Mengapa memakai dataflow terpisah
- at: 667
  label: 'Run pertama: salin dataset sekali'
- at: 771
  label: Muat dataset tren
- at: 799
  label: Append baris hari ini ke riwayat
- at: 839
  label: Perbarui, jadwalkan, jangan jalankan
- at: 909
  label: Template app snapshot
questions:
- q: Bagaimana menunjukkan kondisi pipeline pada hari pertama tiap bulan?
  a: Simpan snapshot pipeline sesuai jadwal, dengan tanggal di tiap baris, dan append ke dataset riwayat. Lalu kelompokkan chart berdasarkan tanggal snapshot.
- q: Mengapa dataflow snapshot sebaiknya terpisah dari yang utama?
  a: Dataflow utama bisa berjalan berkali-kali sehari, dan tiap run akan menambah salinan lagi. Yang terpisah hanya berjalan sesering snapshot yang Anda mau.
- q: Risiko apa yang Anda pantau pada snapshot harian?
  a: Jumlah baris. Dataset 100.000 baris yang disimpan tiap hari menjadi lebih dari 36 juta baris dalam setahun. Simpan hanya field dan baris yang perlu, atau simpan mingguan.
links:
- title: 'Salesforce Ben: gambaran transformasi dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Dataset diganti di setiap run, jadi data kemarin hilang. Untuk melihat tren, Anda harus menyimpan salinan tiap hari.

**Siapkan sekali**
1. Buat dataflow baru khusus snapshot.
2. Muat dataset harian dengan node edgemart dan register dengan nama baru, misalnya "Pipeline Trended". Jalankan. Ini membuat dataset riwayat.

**Lalu ubah**
3. Tambahkan node edgemart kedua yang memuat dataset riwayat.
4. Append baris harian ke riwayat.
5. Arahkan node register ke append, supaya hasilnya disimpan menimpa riwayat.
6. Perbarui dan jadwalkan. Jangan jalankan sekarang, atau hari ini tersimpan dua kali.

Riwayat bertambah satu salinan penuh tiap kali.

Tambahkan field tanggal snapshot ke baris harian. Tanpanya salinan tidak bisa dibedakan.

Ada juga template app snapshot di Create App yang membuatkan ini untuk Anda. Coba itu dulu.
