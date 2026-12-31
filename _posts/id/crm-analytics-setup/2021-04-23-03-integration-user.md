---
title: "Apa fungsi Analytics Integration User?"
description: "CRM Analytics membaca data Salesforce sebagai Integration User. Beri akses baca ke objek dan field kustom, dan jangan pernah menghapusnya."
lang: id
section: crm-analytics-setup
number: 3
slug: integration-user
nav: "Integration User"
icon: plug
permalink: /id/crm-analytics-setup/integration-user/
video: "0UrasqsdHXU"
start: 124
end: 233
moments:
  - at: 124
    label: "Siapa yang membaca data Salesforce Anda"
  - at: 160
    label: "Beri akses ke field kustom"
  - at: 190
    label: "Bahasanya menentukan nilai data Anda"
questions:
  - q: "Data sync gagal karena tidak bisa membaca sebuah field. Apa kemungkinan penyebabnya?"
    a: "Integration User tidak punya akses baca ke field itu. Beri akses tingkat field, lalu jalankan data sync lagi."
  - q: "Integration User bisa membaca banyak record. Bagaimana menjaga kerahasiaan data?"
    a: "Aksesnya hanya menentukan data yang masuk. Gunakan berbagi app dan row-level security di dataset untuk membatasi yang dilihat tiap orang."
links:
  - title: "Trailhead: keamanan data di CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
Saat CRM Analytics menyalin data dari Salesforce, perlu ada pengguna yang membacanya. Itulah Analytics Integration User. Salesforce membuatnya untuk Anda. Jangan dihapus, atau pemuatan data akan berhenti.

Secara default, ia bisa membaca sebagian besar objek dan field standar. Objek dan field kustom Anda tidak otomatis terlihat olehnya. Saat menambah objek atau field kustom:

1. Beri Integration User akses baca ke objeknya.
2. Beri akses baca ke tiap field lewat field-level security.
3. Jalankan sync lagi dan periksa peringatannya.

Ini hal pertama yang diperiksa saat sync mengeluhkan field yang jelas-jelas bisa Anda lihat sendiri. Akses Anda tidak berpengaruh di sini.

Pengguna ini punya efek kedua yang sering mengejutkan. Bahasanya menentukan bahasa **nilai** yang dimuat, misalnya tahap opportunity. Kalau tahapnya muncul dalam bahasa Inggris padahal seharusnya bahasa Spanyol, periksa bahasa dan locale pengguna ini. Judul dan header dashboard tidak berasal darinya.
