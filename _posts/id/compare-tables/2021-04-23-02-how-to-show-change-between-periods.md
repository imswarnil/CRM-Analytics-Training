---
title: Perubahan antarperiode (period over period)
description: 'Hitung perubahan bulan ke bulan di compare table: edit kolom kloning, pilih fungsi Period Over Period, dan tampilkan sebagai persentase.'
lang: id
section: compare-tables
number: 2
slug: how-to-show-change-between-periods
nav: Period over period
icon: percent
permalink: "/id/compare-tables/how-to-show-change-between-periods/"
video: N9PnO2TVC1o
start: 159.4
end: 310.2
moments:
- at: 159
  label: Edit kolom kloning
- at: 171
  label: Formula sederhana memakai huruf kapital
- at: 185
  label: Fungsi untuk angka, tanggal, dan teks
- at: 223
  label: Fungsi window siap pakai
- at: 249
  label: Pilih period over period
- at: 262
  label: Format angka mana yang menang
questions:
- q: Apa yang dilakukan window function di SAQL?
  a: Ia menghitung melintasi baris hasil yang dikelompokkan, misalnya running total, peringkat, atau perubahan dari baris sebelumnya. Memakai klausa over dengan rentang baris, partisi, dan urutan.
- q: Mengapa baris pertama kolom period over period kosong?
  a: Tidak ada baris sebelumnya untuk dibandingkan, jadi hasilnya null. Sembunyikan, atau ganti dengan coalesce kalau nol memang benar.
- q: Anda mengubah format angka pada field dataset tetapi compare table mengabaikannya. Mengapa?
  a: Format yang diatur di kolom compare table mengalahkan format field dataset. Ubah di kolomnya langsung.
snippets:
- title: Perubahan bulan ke bulan di SAQL
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', sum('Amount') as 'A', ((sum('Amount') - sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month'))) / (sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month')))) as 'B';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
    q = limit q 2000;
- title: Formula kolom sederhana
  lang: text
  code: |
    A/B
    A-B
    (A-B)/B
---
Anda punya jumlah amount per bulan di kolom A dan klonnya di kolom B. Sekarang ubah klon itu menjadi perubahan dari bulan sebelumnya.

1. Buka menu kolom kloning dan pilih **Edit this Column**.
2. Beri nama.
3. Buka daftar f(x) dan pilih **Period Over Period**.
4. Pilih measure, month over month, dan percentage change.
5. Pilih format persen dan terapkan.

Panel yang sama menerima formula biasa dengan huruf kolom, seperti A/B atau A-B. Hurufnya harus kapital. Ada juga fungsi untuk angka, tanggal, dan teks, serta fungsi siap pakai lain: running total, peringkat dalam grup, persentase dari grup, dan sliding window.

Format yang Anda atur di sini mengalahkan format yang disimpan pada field dataset, jadi ubah di sini kalau terlihat salah.

Bulan pertama tidak menampilkan nilai. Itu benar, karena tidak ada bulan sebelumnya.
