---
title: 'Dashboard JSON: cara membacanya'
description: Buka JSON di balik dashboard CRM Analytics dan temukan widget, query, global filter, dan connected data sources, tempat binding diletakkan.
lang: id
section: bindings
number: 1
slug: how-to-read-dashboard-json
nav: Dashboard JSON
icon: braces
permalink: "/id/bindings/how-to-read-dashboard-json/"
video: vVw8j_tw7KQ
start: 14.7
end: 365.7
moments:
- at: 14
  label: Buka JSON sebuah dashboard
- at: 77
  label: Apa yang terjadi saat dashboard dimuat
- at: 126
  label: Query yang pergi ke sumber live
- at: 230
  label: Tur file dashboard sungguhan
- at: 283
  label: Step dan widget
- at: 333
  label: Cara widget menyebut query-nya
questions:
- q: Di mana Anda melihat di dashboard JSON saat chart menampilkan data yang salah?
  a: Cari widget-nya dulu dan baca properti step-nya. Lalu cari nama itu di bawah steps, yang memuat query, filter, dan tipenya.
- q: Apa perbedaan step dan widget?
  a: Step adalah query yang mengambil data. Widget adalah yang dilihat pengguna, seperti chart atau tabel, dan menunjuk ke satu step.
- q: Bagaimana mengenali global filter di dashboard JSON?
  a: Ia ada di bagian filters pada tingkat node state, bukan di dalam query satu step.
snippets:
- title: Bagian-bagian file dashboard
  lang: json
  code: |
    {
      "label": "Sales overview",
      "state": {
        "dataSourceLinks": [],
        "filters": [],
        "steps": {
          "Amount_by_Stage_1": { "type": "aggregateflex" }
        },
        "widgets": {
          "chart_1": {
            "type": "chart",
            "parameters": { "step": "Amount_by_Stage_1" }
          }
        }
      },
      "datasets": []
    }
links:
- title: Panduan developer Dashboard JSON
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
---
Setiap dashboard disimpan sebagai file JSON. Dalam mode edit, tekan Ctrl+E, atau Cmd+E di Mac, untuk membukanya. Anda butuh akses edit ke dashboard.

Bagian-bagian ini penting untuk binding:

- **steps**: query-nya. Layar sekarang menyebut "query", tetapi file masih menyebut "step".
- **widgets**: chart, tabel, toggle, dan teks, masing-masing dengan pengaturannya.
- **filters**: global filter dashboard.
- **dataSourceLinks**: koneksi antar dataset.
- **datasets**: nama dan ID setiap dataset yang dipakai.

Widget tidak menyimpan data. Properti step-nya memberi nama sebuah query, dan nama itu membawa Anda ke tempat yang tepat di bawah steps. Sebagian besar perubahan dimulai dengan pencarian kecil ini.

Label, format angka, dan warna juga bisa berasal dari XMD dataset, jadi jangan berharap semuanya ada di file ini.

Simpan dashboard sebelum mengubah JSON-nya. Satu koma yang hilang cukup untuk merusaknya.
