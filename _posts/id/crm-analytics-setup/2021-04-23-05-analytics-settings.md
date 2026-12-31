---
title: "Pengaturan Analytics di Salesforce Setup"
description: "Temukan pengaturan Analytics di Salesforce Setup, aktifkan atau matikan fitur, dan uji fitur beta di sandbox sebelum ke production."
lang: id
section: crm-analytics-setup
number: 5
slug: analytics-settings
nav: "Pengaturan Analytics"
icon: settings
permalink: /id/crm-analytics-setup/analytics-settings/
video: "0UrasqsdHXU"
start: 312
end: 366
moments:
  - at: 312
    label: "Buka pengaturan Analytics"
  - at: 326
    label: "Aktifkan atau matikan fitur"
  - at: 342
    label: "Coba fitur beta di sandbox"
questions:
  - q: "Bagaimana cara mengaktifkan CRM Analytics di sebuah org?"
    a: "Di Setup, cari Analytics, buka Getting Started, dan aktifkan CRM Analytics. Lalu berikan lisensi dan permission set kepada pengguna."
  - q: "Mengapa pengaturan analitik perlu diuji di sandbox dulu?"
    a: "Beberapa pengaturan mengaktifkan fitur beta atau mengubah cara data dimuat. Sandbox menunjukkan dampaknya sebelum pengguna dan dashboard sungguhan bergantung padanya."
---
Bagian terakhir dari penyiapan awal adalah halaman pengaturan. Di Salesforce Setup, cari Analytics dan buka Settings. Anda akan melihat daftar fitur dengan kotak centang.

Pilihan ini berlaku untuk satu org. Yang Anda aktifkan di sandbox tidak otomatis aktif di production, jadi catat tiap perubahan dan ulangi di sana dengan sengaja.

Periksa daftarnya sekali di awal proyek:

1. Baca fungsi tiap opsi.
2. Biarkan mati apa yang tidak diperlukan proyek. Koneksi output, misalnya, mengirim data ke luar sistem, jadi harus ada yang memutuskan bahwa itu memang diperlukan.
3. Coba fitur beta di sandbox dulu. Pada musim semi 2021, menulis query dengan SQL adalah salah satunya.

Fitur dan label betanya sudah berubah sejak rekaman ini, jadi baca halaman Anda sendiri, bukan yang di video. Kalau ada menu atau konektor dari tutorial yang tidak muncul di org Anda, halaman ini tempat yang tepat untuk diperiksa.
