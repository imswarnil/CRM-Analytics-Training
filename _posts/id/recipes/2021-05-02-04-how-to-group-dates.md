---
title: Kelompokkan tanggal jadi Last Year dan Last 30 Days
nav: Bucket tanggal
description: Pakai bucket relative date di recipe untuk memberi label Last Year atau Last 30 Days, supaya dashboard cukup satu toggle. Hindari rentang yang tumpang tindih.
lang: id
section: recipes
number: 4
slug: how-to-group-dates
icon: calendar-range
permalink: "/id/recipes/how-to-group-dates/"
video: RwAjt3m4uBU
start: 623.1
end: 935.5
moments:
- at: 623
  label: Toggle untuk rentang tanggal
- at: 686
  label: Rentang absolute atau relative
- at: 699
  label: Beri label tahun lalu
- at: 749
  label: Rentang tidak boleh tumpang tindih
- at: 799
  label: 60 sampai 30 hari lalu, 30 hari terakhir
- at: 876
  label: Tanggal lain dan null
questions:
- q: Apa perbedaan bucket tanggal absolute dan relative?
  a: Bucket absolute punya tanggal mulai dan selesai yang tetap. Bucket relative dihitung dari hari recipe berjalan, jadi bergerak maju sendiri.
- q: Field yang dibuat dengan bucket relative date benar minggu lalu dan salah hari ini. Mengapa?
  a: Label ditulis saat recipe berjalan. Kalau recipe berhenti berjalan, "Last 30 days" tetap berarti 30 hari sebelum run terakhir.
links:
- title: 'Salesforce Blogger: mengurai soal tanggal di recipe'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
Pengguna menyukai toggle untuk rentang tanggal. Beri label tiap baris di recipe, dan toggle cukup menampilkan nilai dari satu field.

Pilih close date, klik **Bucket**, dan pilih **Relative**. Atur awal dan akhir tiap rentang:

| Label | Unit | From | To |
| --- | --- | --- | --- |
| Last year | Year | -1 | -1 |
| 60 to 30 days ago | Day | -60 | -30 |
| Last 30 days | Day | -29 | today |

Anda boleh mencampur tahun, kuartal, dan hari dalam satu field. Rentangnya tidak boleh tumpang tindih, karena satu baris hanya bisa menampung satu label. "Current year" dan "Current quarter" tidak muat di field yang sama. Buat dua field untuk itu. Di awal Januari, "Last 30 days" juga menjangkau tahun lalu, jadi uji itu juga.

Beri label juga pada tanggal lain dan null. Jadwalkan recipe harian, atau labelnya menjadi usang.
