---
title: Kelompokkan (bucket) nilai teks di recipe
nav: Bucket nilai teks
description: Ubah true dan false, atau daftar nilai apa pun, menjadi label yang dipahami orang. Termasuk null, nilai sisa, dan opsi mengganti kolom asli.
lang: id
section: recipes
number: 3
slug: how-to-bucket-text-values
icon: tags
permalink: "/id/recipes/how-to-bucket-text-values/"
video: RwAjt3m4uBU
start: 341.7
end: 622.7
moments:
- at: 341
  label: Tambah node atau buat cabang
- at: 391
  label: Transformasi untuk kolom teks
- at: 466
  label: Ubah true dan false menjadi Yes dan No
- at: 506
  label: Nilai yang tidak tampil di pratinjau
- at: 544
  label: Null dan nilai sisa
- at: 569
  label: Simpan atau ganti kolom asli
questions:
- q: Sebuah nilai tidak ada di daftar saat Anda membuat bucket. Apakah berarti tidak ada di data?
  a: Tidak selalu. Daftarnya berasal dari sampel pratinjau, jadi nilai yang jarang bisa tidak muncul. Ketik sendiri dan recipe akan memakainya pada seluruh data.
- q: Apa yang terjadi pada nilai yang tidak Anda masukkan ke bucket mana pun?
  a: Kalau opsi nilai sisa tidak dinyalakan, baris itu menyimpan nilai aslinya di field baru. Nyalakan untuk memberinya label seperti Other.
---
Nilai mentah sering bukan yang ingin dibaca pengguna. Bucket memetakan tiap nilai ke sebuah label.

Klik tanda plus setelah join dan tambahkan node **Transform**. Node yang diletakkan di garis mengubah semua yang ada sesudahnya. Cabang adalah jalur terpisah, jadi jalur lain tetap seperti semula.

1. Pilih kolom teks di pratinjau. Toolbar menunjukkan apa yang bisa dilakukan pada teks.
2. Klik **Bucket**. Petakan "true" ke "Yes" dan "false" ke "No".
3. Beri null sebuah label, misalnya "N/A".
4. Beri nilai sisa sebuah label, misalnya "Other".
5. Tentukan apakah kolom asli disimpan, lalu beri nama field baru.

Kolom baru muncul di paling kanan pratinjau, bukan di sebelah yang asli.

Nilai di layar berasal dari sampel. Kalau Anda tahu sebuah nilai ada tetapi tidak terlihat, ketik saja. Untuk dataset akhir, buang kolom yang tidak dibutuhkan, supaya pengguna tidak melihat dua field yang mirip.
