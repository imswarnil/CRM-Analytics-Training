---
title: Bersihkan dataset dan node dataflow yang tak terpakai
nav: Bersihkan job data
description: Dataset lama terus berjalan di dataflow dan memakan waktu serta baris. Cari yang tidak pernah di-query, backup filenya, lalu hapus node-nya.
lang: id
section: best-practices
number: 3
slug: how-to-clean-up-unused-datasets
icon: trash-2
permalink: "/id/best-practices/how-to-clean-up-unused-datasets/"
video: U0hTmWpG_1g
start: 227.9
end: 333.4
moments:
- at: 227
  label: Pakai lebih dari satu job data
- at: 254
  label: Node lama tetap berjalan
- at: 266
  label: Cari dataset yang tidak dipakai siapa pun
- at: 292
  label: Satu tujuan jelas per dataset
- at: 321
  label: Kenali limitnya
questions:
- q: Dataflow malam Anda butuh tiga jam. Di mana Anda melihat dulu?
  a: Di detail job di monitor, untuk melihat node mana yang paling lama. Lalu hapus node untuk dataset tak terpakai, buang field yang tidak perlu, dan pecah sisanya ke job terpisah.
- q: Anda menghapus dataset, dan besoknya muncul lagi. Mengapa?
  a: Recipe atau dataflow masih menulisnya. Hapus dulu node output atau register dari job, baru hapus dataset.
---
Di bulan-bulan pertama proyek Anda membuat banyak dataset untuk mencoba-coba. Belakangan Anda memakai lima, dan lima belas lainnya tetap berjalan tiap malam. Semuanya makan waktu, dan barisnya dihitung ke limit Anda.

Pembersihannya seperti ini:

1. Di Data Manager, buka daftar dataset dan lihat kapan masing-masing terakhir di-query.
2. Catat yang sudah lama tidak dipakai siapa pun.
3. Tanyakan pemiliknya. Laporan akhir tahun bisa terlihat tak terpakai di bulan Juni.
4. Unduh dataflow sebagai backup.
5. Cari node yang membangun dataset itu dan hapus.
6. Jalankan job dan bandingkan waktunya.

Hapus node-nya, bukan hanya dataset. Kalau node tetap ada, run berikutnya membuat dataset itu lagi.

Pakai beberapa job yang lebih kecil, supaya masing-masing bisa punya jadwal sendiri. Tentukan tiap dataset tentang apa. Taruh key bersama, seperti Id akun, di semuanya, supaya dashboard bisa menghubungkannya.
