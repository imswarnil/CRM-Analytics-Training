---
title: Hitung umur opportunity di dataflow
description: Hitung berapa hari deal terbuka dengan daysBetween, tambahkan tanggal run terakhir, lalu hubungkan node baru dan jalankan dataflow tanpa error.
lang: id
section: dataflows
number: 5
slug: how-to-calculate-opportunity-age
nav: Umur opportunity (hari)
icon: calendar-clock
permalink: "/id/dataflows/how-to-calculate-opportunity-age/"
video: fiVVRLc58Yw
start: 894.1
end: 1112.4
moments:
- at: 894
  label: Buat field umur numerik
- at: 918
  label: Cara daysBetween membaca tanggal
- at: 976
  label: Precision, scale, dan nilai default
- at: 1010
  label: Tambahkan tanggal run
- at: 1058
  label: Hubungkan node baru dan jalankan
questions:
- q: Bagaimana menghitung umur opportunity terbuka di SAQL?
  a: Pakai daysBetween dengan created date dan now(). Konversi created date dulu, misalnya toDate(CreatedDate_sec_epoch).
- q: Apa itu precision dan scale pada field numerik?
  a: Precision adalah total digit yang bisa ditampung field. Scale adalah berapa di antaranya berada setelah koma desimal.
- q: Dataflow gagal pada field tanggal baru. Apa yang diperiksa dulu?
  a: Format tanggalnya. Harus cocok dengan cara nilai ditulis, termasuk bagian waktu kalau ada.
snippets:
- title: Jumlah hari terbuka, untuk deal terbuka dan closed
  lang: saql
  code: |
    case
      when 'StageName' == "Closed Won" || 'StageName' == "Closed Lost"
        then daysBetween(toDate(CreatedDate_sec_epoch), toDate(CloseDate_sec_epoch))
      else daysBetween(toDate(CreatedDate_sec_epoch), now())
    end
links:
- title: 'Salesforce Ben: gambaran transformasi dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Untuk deal yang closed, hitung dari created date sampai close date. Untuk yang terbuka, hitung dari created date sampai hari ini.

Ada dua cara memberi tanggal ke `daysBetween`. Anda bisa memakai field yang berakhiran `_sec_epoch`, yaitu tanggal dalam bentuk angka. Atau konversi teksnya sendiri, dan formatnya harus persis cocok. Created date punya waktu di dalamnya. Close date tidak.

Atur tipe ke Numeric, dengan scale 0 karena Anda ingin hari bulat, dan default 0.

Field ketiga menyimpan waktu run. Taruh di dashboard untuk menunjukkan umur datanya. Field tanggal butuh format, dan editor tidak memeriksanya.

Sekarang hubungkan node-nya. Buka node register dan ubah sumbernya, atau seret panahnya, tetapi hati-hati karena tombol hapusnya dekat. Perbarui dataflow dan jalankan setelah tiap perubahan kecil.
