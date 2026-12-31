---
title: Rencanakan snapshot data dan tambahkan cap tanggal
nav: Tanggal snapshot
description: Pilih antara app template snapshot dan recipe buatan sendiri, lalu cap tiap baris dengan tanggal run supaya salinannya bisa dibedakan.
lang: id
section: recipes
number: 13
slug: how-to-add-a-snapshot-date
icon: camera
permalink: "/id/recipes/how-to-add-a-snapshot-date/"
video: ZjndHJc6UHs
start: 11.8
end: 216.9
moments:
- at: 11
  label: Apa yang dibuat di sini
- at: 28
  label: Template app snapshot
- at: 76
  label: Muat dataset harian
- at: 126
  label: Jalankan dengan jadwal sendiri
- at: 169
  label: Tambahkan tanggal snapshot
questions:
- q: Kapan Anda membuat snapshot di recipe, bukan memakai app template?
  a: 'Saat Anda butuh kendali: join, filter sendiri, field tambahan, atau aturan sendiri untuk menghapus baris lama. Untuk riwayat sederhana beberapa field, template lebih cepat.'
- q: Dataset sumber diperbarui tiap jam. Seberapa sering recipe snapshot dijalankan?
  a: Sesering bisnis butuh satu titik di tren, sering sekali sehari atau seminggu. Ia punya jadwal sendiri dan tidak mengikuti sumbernya.
snippets:
- title: 'Tanggal snapshot (tipe output: tanggal dan waktu)'
  lang: text
  code: 'now()

    '
---
Dataset menunjukkan keadaan sekarang. Untuk melihat seperti apa pipeline bulan lalu, Anda harus menyimpan salinan seiring waktu.

Ada dua cara. **App template:** pilih Create, lalu App, dan cari template snapshot. Ia menanyakan dataset atau objek yang disalin, field mana, dan berapa lama disimpan, serta memberi Anda dashboard juga. Coba ini dulu.

**Recipe sendiri:** lebih banyak kerja, tetapi Anda yang menentukan semuanya.

1. Buat recipe yang membaca dataset yang ingin dilacak.
2. Tambahkan node Transform dengan custom formula yang mengembalikan waktu run, `now()`. Atur tipe output ke tanggal dan waktu.
3. Beri nama field "Snapshot Date". Tiap baris sekarang membawa hari saat disalin.

Pisahkan recipe ini dari yang membangun dataset. Sumbernya bisa diperbarui sepuluh kali sehari sementara Anda menyimpan satu salinan.

Tentukan frekuensinya sebelum mulai. Anda tidak bisa kembali menyimpan hari yang terlewat.
