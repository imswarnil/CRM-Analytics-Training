---
title: Buat riwayat snapshot dengan node Append
nav: Append dan pangkas riwayat
description: Jalankan recipe sekali untuk membuat dataset riwayat, lalu append tiap salinan baru. Jadwalkan, dan hapus baris lama sebelum dataset terlalu besar.
lang: id
section: recipes
number: 15
slug: how-to-build-a-snapshot-history
icon: layers
permalink: "/id/recipes/how-to-build-a-snapshot-history/"
video: ZjndHJc6UHs
start: 317.2
end: 620.3
moments:
- at: 317
  label: Jalankan sekali untuk membuat dataset
- at: 372
  label: Muat riwayat sebagai input
- at: 438
  label: Append, bukan join
- at: 488
  label: Cocokkan field
- at: 515
  label: Jadwalkan snapshot
- at: 570
  label: Hapus baris lama
questions:
- q: Mengapa snapshot di-append, bukan di-join?
  a: Tiap snapshot adalah kumpulan record yang sama pada tanggal lain. Tempatnya di bawah satu sama lain sebagai baris baru. Join akan menaruhnya berdampingan sebagai kolom.
- q: Recipe snapshot berjalan dua kali hari ini. Apa dampaknya?
  a: Baris hari ini ada dua kali di riwayat, jadi jumlah untuk tanggal itu berlipat. Hapus satu salinan, dan jalankan recipe hanya lewat jadwal.
- q: Bagaimana menyimpan hanya riwayat satu tahun?
  a: Jalankan recipe kedua sesuai jadwal. Ia membaca riwayat, memfilter tanggal snapshot, dan menyimpan hasilnya dengan nama dataset yang sama.
links:
- title: 'Salesforce Blogger: praktik terbaik platform data CRM Analytics'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
Dataset riwayat tidak bisa menjadi input sebelum ada. Jadi Anda membangunnya dalam dua putaran.

**Putaran pertama.** Baca sumber, tambahkan tanggal snapshot, dan tulis ke dataset baru. Jalankan sekali.

**Putaran kedua.** Edit recipe yang sama:

1. Tambahkan dataset riwayat baru sebagai input kedua.
2. Hubungkan keduanya dengan **Append**, bukan Join.
3. Periksa bahwa tiap field berada di bawah pasangannya.
4. Biarkan nama output, supaya baris lama dan baru disimpan bersama.
5. Simpan, tetapi jangan jalankan. Hari ini sudah ada di dalamnya.
6. Jadwalkan mulai besok.

Dengan 500 baris pada hari pertama dan 400 pada hari kedua, riwayatnya berisi 900.

Jumlah baris adalah risikonya. Filter berdasarkan tanggal snapshot dari waktu ke waktu dan simpan, misalnya, satu tahun.

Sejak video dibuat, node Output punya pilihan bernama **Existing Dataset** yang bisa menambahkan baris langsung. Run ganda tetap menghasilkan duplikat.
