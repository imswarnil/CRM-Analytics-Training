---
title: "Memahami permission set CRM Analytics"
description: "Manage Analytics memberi akses admin penuh. Permission set yang lebih kecil bisa hanya mengizinkan melihat, mengunduh data, atau membuat dashboard."
lang: id
section: crm-analytics-setup
number: 2
slug: permission-sets
nav: "Memahami permission set"
icon: shield-check
permalink: /id/crm-analytics-setup/permission-sets/
video: "0UrasqsdHXU"
start: 72
end: 124
moments:
  - at: 72
    label: "Izin menentukan apa yang bisa dilakukan"
  - at: 90
    label: "Manage Analytics adalah izin admin"
  - at: 106
    label: "Permission set kecil untuk peran lain"
questions:
  - q: "Apa perbedaan Manage Analytics dan Use Analytics?"
    a: "Manage Analytics untuk admin dan mencakup job data serta pengaturan. Use Analytics memungkinkan orang membuka apa yang dibagikan kepada mereka."
  - q: "Bagaimana mengatur akses untuk viewer, pembuat dashboard, dan admin?"
    a: "Buat satu permission set untuk tiap peran. Viewer memakai analitik, pembuat juga membuat app dan dashboard, dan admin mengelola semuanya. Beri tiap orang hanya yang diperlukan."
---
Lisensi memberi pengguna produknya. Permission set menentukan apa yang bisa dilakukan di dalamnya. Anda bisa menggabungkan beberapa izin dalam satu set, atau membuat set yang sangat kecil.

Tiga tingkat yang umum:

- **Admin**: Manage Analytics. Satu izin ini memberi kendali atas seluruh produk, jadi cukup sedikit orang yang memilikinya.
- **Pembuat dashboard**: izin membuat dan mengedit dashboard.
- **Viewer**: Use Analytics, dan mungkin izin mengunduh data.

Tentukan set ini di awal proyek dan catat siapa masuk ke mana. Mencabut hak belakangan, saat orang sudah terbiasa, butuh waktu lama.

Kesalahan yang umum adalah memberi semua orang Manage Analytics karena semua masalah akses langsung hilang. Akibatnya, setiap pengguna juga bisa mengubah job data dan pengaturan. Hati-hati juga dengan unduhan, karena file yang sudah keluar dari sistem tidak lagi dilindungi olehnya.
