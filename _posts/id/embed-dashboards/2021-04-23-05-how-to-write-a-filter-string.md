---
title: Sintaks filter string dashboard tersemat
description: 'Tulis sendiri filter string untuk dashboard CRM Analytics tersemat: nama dataset, field, operator, dan nilai record, untuk satu atau beberapa dataset.'
lang: id
section: embed-dashboards
number: 5
slug: how-to-write-a-filter-string
nav: Sintaks filter string
icon: braces
permalink: "/id/embed-dashboards/how-to-write-a-filter-string/"
video: keuwXKOcp1g
start: 643.4
end: 773.1
moments:
- at: 643
  label: 'Ulasan: taruh, filter, ulangi'
- at: 671
  label: Halaman record atau tab terpisah
- at: 708
  label: Sintaks manual
- at: 727
  label: Tanda kutip di Lightning dan Classic
- at: 750
  label: Tambahkan dataset kedua
questions:
- q: Bagian apa saja yang diperlukan filter string untuk dashboard tersemat?
  a: API name dataset, field di dataset itu, operator, dan nilai dari record, seperti $Id. Tiap dataset punya entrinya sendiri di objek datasets.
- q: Apa beda filter dan selection di dalam string?
  a: Filter membuang semua baris lain, jadi pengguna hanya melihat data itu. Selection menyorot nilai pada dashboard yang masih memuat semua data, jadi pengguna bisa mengubahnya.
snippets:
- title: Satu dataset, halaman Lightning
  lang: text
  code: "{'datasets': {'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]}}\n"
- title: Dua dataset, halaman Lightning
  lang: text
  code: |
    {'datasets': {
      'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}],
      'Cases': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]
    }}
---
Ulasan dulu: taruh komponen di halaman, pilih dashboard, dan tambahkan satu filter untuk tiap dataset. Anda juga bisa memberi dashboard tab sendiri di sebuah app, tetapi di sana tidak ada record untuk dasar filter.

Filter builder hampir selalu cukup. Anda butuh **filter string** saat builder tidak bisa menyatakan yang Anda mau. Ada empat bagian:

1. API name dataset
2. field di dataset itu
3. operator
4. nilai dari record, ditulis dengan tanda dolar, seperti `$Id`

Untuk dataset tambahan, beri koma setelah kurung siku penutup yang pertama dan tulis yang berikutnya dengan cara sama, di dalam kurung kurawal yang sama.

Kesalahannya hampir selalu kecil: kurung yang kurang, label yang dipakai sebagai pengganti API name, atau tanda kutip yang salah. Video memakai kutip tunggal di Lightning dan kutip ganda di Classic. Buat dengan satu dataset, uji, baru tambahkan yang berikutnya.
