---
title: Tambahkan role hasil flatten ke pengguna
nav: Pengguna dengan role
description: Join role hasil flatten ke objek User sekali dan simpan. Pakai ulang dataset itu di mana pun record punya pemilik dan butuh row-level security.
lang: id
section: recipes
number: 17
slug: how-to-add-roles-to-users
icon: user-check
permalink: "/id/recipes/how-to-add-roles-to-users/"
video: r3jIhCy0wcw
start: 280.7
end: 446.7
moments:
- at: 280
  label: Ambil objek User
- at: 305
  label: Satu pengguna, satu role
- at: 333
  label: Cocokkan ID role dengan ID role
- at: 358
  label: Periksa hasilnya
- at: 383
  label: Buat sekali untuk semua dataset
questions:
- q: Field apa yang menghubungkan pengguna ke role hasil flatten?
  a: UserRoleId di User dan Id di User Role. Tiap pengguna punya paling banyak satu role, jadi lookup menemukan satu baris atau tidak sama sekali.
- q: Setelah menambah role hasil flatten, sebagian pengguna punya daftar kosong. Apakah itu kesalahan?
  a: Biasanya bukan. Mereka mungkin tidak punya role, atau role-nya di puncak tanpa siapa pun di atasnya. Tentukan siapa yang boleh melihat record milik mereka.
---
Daftar role harus sampai ke record, dan jalannya lewat pemilik.

1. Di recipe berisi role hasil flatten, tambahkan objek **User** sebagai input.
2. Join keduanya dengan pengguna di kiri. Cocokkan ID role pengguna dengan ID role.
3. Pakai lookup biasa. Pengguna punya satu role, jadi tidak perlu opsi multinilai.
4. Beri field baru prefiks seperti "Roles".
5. Tulis hasilnya ke dataset bernama "Users with Roles".

Mulai sekarang, lookup pemilik record apa pun di dataset ini, bukan di objek User biasa. Opportunity, case, dan task semuanya mendapat daftar role dengan cara yang sama.

Lakukan ini sebelum membuat dataset lain. Menambahkannya belakangan berarti mengedit setiap recipe.

Jadwalkan sebelum recipe yang membacanya. Saat ada yang ganti role, aksesnya baru mengikuti setelah keduanya berjalan.

Join hanya menambahkan field. Security predicate pada dataset akhirlah yang membatasi baris.
