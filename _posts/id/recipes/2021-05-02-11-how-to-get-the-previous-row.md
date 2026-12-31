---
title: Ambil baris sebelumnya dengan lag di recipe
nav: 'Baris sebelumnya: lag'
description: Nyalakan multiple row formula dan pakai lag untuk membaca baris sebelumnya. Partisi per opportunity dan urutkan per tanggal, atau dapat nilai deal lain.
lang: id
section: recipes
number: 11
slug: how-to-get-the-previous-row
icon: history
permalink: "/id/recipes/how-to-get-the-previous-row/"
video: spvKiA4n-w4
start: 554.0
end: 926.3
moments:
- at: 554
  label: Snapshot dari deal yang sama
- at: 605
  label: Amount sebelumnya
- at: 646
  label: Nyalakan multiple row formula
- at: 764
  label: Partisi per opportunity
- at: 789
  label: Urutkan per tanggal snapshot
- at: 873
  label: Lakukan hal sama untuk stage
questions:
- q: Apa itu window function di recipe?
  a: Formula yang bisa membaca baris lain di grup yang sama, seperti baris sebelumnya atau running total. Berbeda dengan agregasi, semua baris tetap ada.
- q: Lag mengembalikan amount dari opportunity lain. Apa yang salah?
  a: Partisinya tidak ada atau memakai field yang salah. Partisi per ID opportunity supaya formula tidak pernah membaca lintas dua deal.
snippets:
- title: Amount sebelumnya (Multiple row formula menyala)
  lang: text
  code: |
    Formula:       lag(Amount)
    Partition by:  OpportunityId
    Order by:      SnapshotDate, ascending
links:
- title: 'Salesforce Blogger: praktik terbaik platform data CRM Analytics'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
File contohnya memuat beberapa opportunity yang sama pada beberapa tanggal. Di tiap baris Anda ingin melihat berapa amount pada tanggal sebelumnya.

Formula biasa hanya melihat satu baris sekali waktu. Untuk membaca baris lain, buka **Custom Formula** dan nyalakan **Multiple row formula**. Lalu atur:

- **Formula:** `lag(Amount)`, yang membaca baris sebelumnya.
- **Partition by:** opportunity. Baris dipisahkan per grup, jadi satu deal tidak pernah mendapat nilai deal lain.
- **Order by:** tanggal snapshot, menaik. "Sebelumnya" tidak ada artinya tanpa urutan.

Pilih tipe output, beri nama field "Previous Amount", dan klik Apply. Lakukan hal yang sama untuk field stage dan pilih teks sebagai output.

Baris pertama tiap deal tidak punya apa pun sebelumnya, jadi null. Itu bukan nol. Untuk teks Anda bisa memasang default seperti "N/A".

`lead` bekerja sama ke arah sebaliknya. Salesforce mencantumkan yang lain, seperti `first_value` dan `rank`, di halaman bantuan tentang window function.
