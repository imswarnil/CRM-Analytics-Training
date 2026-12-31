---
title: "Apa fungsi Analytics Integration User?"
description: "CRM Analytics membaca data Salesforce sebagai Integration User. Beri akses baca ke objek dan field kustom, dan jangan pernah menghapusnya."
lang: id
section: crm-analytics-setup
number: 3
slug: integration-user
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
---
