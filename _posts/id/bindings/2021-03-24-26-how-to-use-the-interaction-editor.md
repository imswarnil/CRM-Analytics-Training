---
title: Buat binding di advanced editor
description: 'Biarkan advanced editor menulis binding: pilih query sumber, data, dan format, lalu periksa hasilnya sebelum menyalinnya ke chart.'
lang: id
section: bindings
number: 26
slug: how-to-use-the-interaction-editor
nav: Editor binding
icon: sliders-horizontal
permalink: "/id/bindings/how-to-use-the-interaction-editor/"
video: "-PB3oVmmQy8"
start: 668.0
end: 999.8
moments:
- at: 668
  label: Buka advanced editor
- at: 738
  label: Apa yang ingin diganti
- at: 766
  label: Pilih query sumber
- at: 822
  label: Ambil datanya
- at: 865
  label: Column cocok untuk pengelompokan
- at: 959
  label: Selection dan asObject
questions:
- q: Apa nilai tambah advanced editor dibanding dashboard JSON?
  a: Ia hanya menampilkan widget terpilih dan query-nya. Ia juga menyusun binding dari pilihan Anda dan menampilkan nilai yang dikembalikan, jadi Anda melihat kesalahan sebelum menyimpan.
- q: Mengapa berguna melihat result sebelum beralih ke selection?
  a: Result menampilkan semua nilai yang bisa diberikan sumber, jadi Anda bisa memeriksa kolom dan bentuknya. Lalu ubah ke selection untuk binding sebenarnya.
snippets:
- title: Binding yang ditulis editor untuk groups
  lang: js
  code: '{{column(Static_1.selection, ["group_by"]).asObject()}}

    '
links:
- title: Fungsi serialisasi data
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-serialization.html
---
Anda tidak perlu lagi mencari di seluruh file dashboard. Pilih chart dan buka **Advanced Editor**. Ia menampilkan dua bagian kecil, widget dan query-nya, dan bisa menyusun binding untuk Anda.

1. Pilih **Create Interaction**.
2. Pilih query sumber. Pratinjau menampilkan barisnya, jadi Anda bisa memastikan itu yang benar.
3. Pilih jenis datanya: cell, column, atau row. Untuk pengelompokan, ambil column, karena propertinya list.
4. Pilih field, di sini `group_by`.
5. Atur source ke selection, karena pengguna akan mengklik.
6. Atur format ke object.

Di tiap langkah Anda melihat binding dan nilai yang dikembalikannya. Mulai dengan result untuk melihat apa yang ditawarkan query, dan ubah ke selection di akhir.

Pratinjau ada untuk membantu, bukan memutuskan. Di video ia tidak menampilkan kutip ganda untuk string, jadi bandingkan sintaksnya dengan properti yang Anda ganti.
