---
title: Pindahkan dashboard ke produksi dengan change set
nav: Change set
description: Change set adalah cara sederhana memindahkan dashboard CRM Analytics dari sandbox ke produksi. Lihat apa yang ditinggalkan Metadata API untuk Anda perbaiki.
lang: id
section: go-live
number: 1
slug: how-to-move-dashboards-with-change-sets
icon: package-open
permalink: "/id/go-live/how-to-move-dashboards-with-change-sets/"
video: "-_XMAbPTbW4"
start: 15.2
end: 124.3
moments:
- at: 15
  label: Cara memindahkan pekerjaan Anda
- at: 38
  label: Id dataset berbeda
- at: 78
  label: Bawa XMD dataset
- at: 90
  label: Conditional formatting terpisah
questions:
- q: Dashboard berjalan di sandbox dan menampilkan error setelah JSON-nya disalin ke produksi. Mengapa?
  a: JSON bisa memuat Id dataset sandbox. Produksi punya Id lain untuk dataset yang sama, jadi harus diganti.
- q: Anda men-deploy dashboard dan dataflow-nya, tetapi chart-nya kosong. Apa yang masih harus dikerjakan?
  a: Jalankan data sync dan dataflow atau recipe di produksi. Deployment memindahkan definisi, bukan baris dataset.
links:
- title: 'Salesforce Developers: pertimbangan packaging untuk XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
Anda membangun dashboard di sandbox dan ingin membawanya ke produksi. Ada dua cara umum.

**Change set** pilihan lebih aman bagi kebanyakan tim. Anda memilih aset di Setup, mengunggahnya, dan men-deploy-nya di org lain. Lihat dependensinya sebelum mengunggah, karena dashboard tidak berguna tanpa dataset dan job yang mengisinya.

**Metadata API** atau JSON yang disalin memberi kendali lebih dan lebih banyak yang harus diperbaiki manual:

- Dashboard JSON bisa memuat Id dataset. Id di produksi berbeda, jadi cari dan ganti.
- XMD dataset, berisi label, format, dan warna, juga harus dipindahkan.
- XMD milik dashboard menyimpan conditional formatting. Kalau terlupa, dashboard berfungsi tetapi warnanya hilang.

Kedua cara tidak memindahkan data. Setelah deployment, jalankan sync dan recipe atau dataflow di produksi.

Periksa security predicate tiap dataset di produksi sebelum membagikan app.
