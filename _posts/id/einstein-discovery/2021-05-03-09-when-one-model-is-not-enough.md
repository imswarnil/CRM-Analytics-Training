---
title: 'Saat satu model tidak cukup: deal dan churn'
nav: Kapan memecah model
description: Deal awal dan akhir punya data berbeda, dan churn bisa berarti banyak hal. Pelajari kapan membuat beberapa model, bukan satu untuk semua record.
lang: id
section: einstein-discovery
number: 9
slug: when-one-model-is-not-enough
icon: split
permalink: "/id/einstein-discovery/when-one-model-is-not-enough/"
video: 8j8znCSR_SU
start: 399.3
end: 763.1
moments:
- at: 399
  label: Versi sederhana scoring deal
- at: 462
  label: Tidak semua deal sama
- at: 508
  label: Tiga model untuk tiga tahap
- at: 552
  label: Pecah per amount atau tipe akun
- at: 618
  label: Apa arti churn di sini?
- at: 723
  label: Ahli yang memutuskan
questions:
- q: Mengapa membuat model terpisah untuk opportunity awal dan akhir?
  a: Deal akhir punya aktivitas, anggota tim, dan diskon yang belum dimiliki deal awal. Satu model akan mencampur kedua kelompok dan memakai field yang kosong untuk banyak baris.
- q: Apa risiko memecah data ke terlalu banyak model?
  a: Tiap model mendapat lebih sedikit baris, dan Einstein Discovery butuh minimal 400 baris dengan outcome diketahui. Anda juga punya lebih banyak model untuk dipantau dan diperbarui.
---
"Beri tahu apakah deal ini akan close" terdengar seperti satu dataset dan satu model. Lihat lebih dekat.

Opportunity baru punya sedikit aktivitas dan hampir tanpa diskon. Deal di tengah proses bisa punya 20 atau 30 field terisi lebih banyak. Deal mendekati akhir bahkan lebih banyak. Jadi bisa lebih baik membuat satu model untuk tiap kelompok stage.

Churn punya masalah serupa. Sebelum memprediksinya, tanyakan:

- Apakah pelanggan pergi sepenuhnya, atau membatalkan satu produk?
- Berapa produk dibatalkan yang dihitung churn?
- Apakah kita menunggu sampai mereka pergi, atau sudah bereaksi saat pemakaian turun?

Tiap jawaban memberi kolom outcome berbeda, dan mungkin model berbeda.

Orang sales atau service berpengalaman melihat perbedaan ini lebih cepat daripada alat apa pun, jadi libatkan satu sejak awal proyek. Tetapi jangan memecah hanya karena bisa. Tiap kelompok butuh cukup baris, dan setiap model tambahan adalah satu hal lagi untuk dirawat.
