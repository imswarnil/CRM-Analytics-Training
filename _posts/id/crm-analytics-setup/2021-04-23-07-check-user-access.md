---
title: "Memeriksa akses CRM Analytics pengguna"
description: "Buka pengguna di Setup dan periksa dua daftar: permission set license assignments dan permission set assignments. Pengguna perlu keduanya."
lang: id
section: crm-analytics-setup
number: 7
slug: check-user-access
nav: "Cek akses pengguna"
icon: user-check
permalink: /id/crm-analytics-setup/check-user-access/
video: "0UrasqsdHXU"
start: 442
end: 518
moments:
  - at: 442
    label: "Buka pengguna di Setup"
  - at: 457
    label: "Periksa lisensi"
  - at: 487
    label: "Periksa permission set"
questions:
  - q: "Pengguna punya lisensi tetapi tidak bisa melihat dashboard. Apa yang diperiksa?"
    a: "Pertama permission set, lalu apakah app dibagikan ke pengguna itu, lalu security predicate di dataset, yang bisa menyembunyikan semua baris."
  - q: "Bagaimana memberi akses ke 200 pengguna sekaligus?"
    a: "Buka permission set, pilih Manage Assignments, dan pilih banyak pengguna sekaligus. Untuk daftar yang lebih besar, muat penugasannya dengan Data Loader."
snippets:
  - title: "SOQL: lisensi apa yang dimiliki pengguna ini?"
    lang: text
    code: |
      SELECT PermissionSetLicense.MasterLabel
      FROM PermissionSetLicenseAssign
      WHERE Assignee.Username = 'ana@example.com'
  - title: "SOQL: permission set apa yang dimiliki pengguna ini?"
    lang: text
    code: |
      SELECT PermissionSet.Label
      FROM PermissionSetAssignment
      WHERE Assignee.Username = 'ana@example.com'
        AND PermissionSet.IsOwnedByProfile = false
---
Saat ada yang bilang analitik tidak berfungsi baginya, mulai dari record penggunanya.

1. Di Setup, buka Users dan klik nama orang itu.
2. Cari **Permission Set License Assignments**. CRM Analytics Plus seharusnya ada di sana. Pengguna di video juga punya lisensi Sales Analytics, yang hanya mencakup satu app siap pakai, bukan seluruh produk.
3. Cari **Permission Set Assignments**. Minimal harus ada satu set dengan izin analitik.
4. Klik sebuah permission set, buka System Permissions, dan gulir ke bawah untuk melihat izin analitik yang dicentang. Di set admin bawaan, sebagian besar sudah dipilih.

Temuan yang paling sering adalah lisensi tanpa permission set. Lisensi saja tidak cukup.

Cari juga masalah sebaliknya. Set admin bawaan mudah diberikan dan memberi kendali yang sangat luas. Kalau seorang viewer memilikinya, ganti dengan yang lebih kecil. Untuk banyak pengguna, query di tab Cuplikan kode lebih cepat daripada mengklik.
