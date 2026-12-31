---
title: Hubungkan bagian tanggal antara dua dataset
description: Filter tanggal berfungsi di kedua dataset, tetapi klik pada bar bulan tidak. Hubungkan field tahun dan bulan yang sebenarnya dikirim chart.
lang: id
section: bindings
number: 23
slug: how-to-connect-date-parts
nav: Hubungkan bagian tanggal
icon: calendar-range
permalink: "/id/bindings/how-to-connect-date-parts/"
video: _PUHjhqmH9I
start: 710.1
end: 1015.3
moments:
- at: 710
  label: Siapkan bagian tanggal di data
- at: 784
  label: Tanggal terhubung dan filter tanggal
- at: 828
  label: Klik pada bulan tidak berefek
- at: 856
  label: Nama asli sebuah date group
- at: 894
  label: Edit koneksi di JSON
- at: 984
  label: Uji kliknya
questions:
- q: Dua dataset dihubungkan lewat Close Date, tetapi klik pada bar bulan tidak memfilter chart lain. Mengapa?
  a: Chart mengirim field gabungan tahun dan bulan, bukan tanggal. Field gabungan itu butuh koneksi sendiri.
- q: Di mana sebaiknya menghitung bucket tanggal seperti "This week" atau "Late"?
  a: Di recipe atau dataflow. Ia menjadi field biasa yang bisa difilter semua orang, dan tidak perlu binding.
snippets:
- title: Koneksi pada tahun dan bulan
  lang: json
  code: |
    "dataSourceLinks": [
      {
        "label": "Close month",
        "name": "Link_Close_Month",
        "fields": [
          {
            "dataSourceName": "opportunities",
            "dataSourceType": "saql",
            "fieldName": "CloseDate_Year~~~CloseDate_Month"
          },
          {
            "dataSourceName": "opportunity_products",
            "dataSourceType": "saql",
            "fieldName": "Opportunity.CloseDate_Year~~~Opportunity.CloseDate_Month"
          }
        ]
      }
    ]
---
Dua dataset terhubung pada close date. Filter tanggal di atas mengubah kedua chart, sesuai harapan. Tetapi klik pada satu bar bulan hanya mengubah datasetnya sendiri.

Alasannya ada pada apa yang dikirim chart. Chart yang dikelompokkan per tahun dan bulan tidak mengirim tanggal. Ia mengirim field gabungan dengan tiga tilde di tengah, `CloseDate_Year~~~CloseDate_Month`. Koneksi Anda tidak memuatnya.

1. Lihat query chart dan salin nama date group.
2. Buka JSON dan cari `dataSourceLinks`.
3. Salin koneksi tanggal dan tempel sebagai yang baru.
4. Di salinan, pakai nama tahun dan bulan untuk tiap dataset.

Pertahankan juga yang asli. Filter tanggal masih membutuhkannya. Video langsung mengubahnya untuk menghemat waktu.

Kalau chart dikelompokkan per kuartal, buat koneksi untuk nama kuartal. Untuk date group buatan sendiri, tambahkan field di recipe dan hubungkan itu.
