---
title: 'computeExpression: tambahkan field di dataflow'
description: Tambahkan node computeExpression ke dataflow dan pakai statement case SAQL untuk memberi nomor stage, supaya chart mengurutkannya sesuai proses tim Anda.
lang: id
section: dataflows
number: 4
slug: how-to-add-a-computed-field
nav: Tambah computed field
icon: calculator
permalink: "/id/dataflows/how-to-add-a-computed-field/"
video: fiVVRLc58Yw
start: 704.5
end: 894.3
moments:
- at: 704
  label: Pilih posisi node
- at: 750
  label: Namai node dan pilih sumbernya
- at: 764
  label: Arti merge with source
- at: 790
  label: Tulis field urutan stage
- at: 846
  label: Uji SAQL sebelum ditempel
questions:
- q: Apa fungsi Merge with source di node computeExpression?
  a: Saat menyala, output berisi semua field input plus yang baru. Saat mati, hanya field baru yang diteruskan ke node berikutnya.
- q: Mengapa menaruh statement case di dataflow, bukan di dashboard?
  a: Ia dihitung sekali saat data dimuat, dan semua lens serta dashboard memakai aturan yang sama. Di dashboard ia berjalan di tiap query dan tersalin di banyak tempat.
snippets:
- title: Beri nomor stage penjualan
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then "1. Qualification"
      when 'StageName' == "Needs Analysis" then "2. Needs Analysis"
      when 'StageName' == "Negotiation/Review" then "3. Negotiation"
      when 'StageName' == "Closed Won" then "4. Won"
      when 'StageName' == "Closed Lost" then "5. Lost"
      else "Other"
    end
links:
- title: 'Salesforce Ben: gambaran transformasi dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Node computeExpression bekerja pada satu baris sekali waktu. Di sini ia menambah angka ke tiap nama stage, karena chart mengurutkan teks berdasarkan huruf, bukan proses penjualan.

1. Cari node terakhir sebelum node register dan ingat namanya. Anda membutuhkannya di langkah berikutnya.
2. Tambahkan node compute expression dan pilih node itu sebagai sumber.
3. Biarkan **Merge with source** menyala, atau field asli Anda hilang.
4. Tambahkan field, atur tipenya ke Text, dan tempel ekspresi `case`.
5. Simpan.

Taruh node setelah setiap augment yang field-nya Anda pakai. Field dari akun belum ada sebelum akun di-join.

Kotak itu tidak memeriksa SAQL Anda. Kesalahan baru muncul saat dataflow berjalan. Coba dulu ekspresinya di editor SAQL sebuah lens, lalu salin ke sini.

Selalu tulis `else`, supaya stage yang ditambahkan tahun depan tetap mendapat nilai.
