---
title: Gabungkan objek di recipe dan simpan dataset-nya
nav: Join dan simpan output
description: Hubungkan Opportunity ke Account dan User di recipe, perbaiki key join yang salah disarankan, dan tambahkan node output yang membuat dataset.
lang: id
section: datasets
number: 9
slug: how-to-join-objects-in-a-recipe
icon: combine
permalink: "/id/datasets/how-to-join-objects-in-a-recipe/"
video: "-0mp2mUjyVI"
start: 1883.9
end: 2336.2
moments:
- at: 1883
  label: Seret Account ke Opportunity
- at: 1922
  label: Pilih tipe join
- at: 1951
  label: Periksa key dan prefiks
- at: 2035
  label: Perbaiki key User yang salah
- at: 2090
  label: Tambahkan node output
- at: 2155
  label: Simpan dan jalankan
- at: 2273
  label: Builder dan recipe dibandingkan
questions:
- q: Recipe berjalan tanpa error tetapi tidak membuat dataset. Apa yang kurang?
  a: Node output. Langkah-langkahnya hanya menyiapkan data di dalam recipe sampai node output menuliskannya ke dataset atau koneksi output.
- q: Key mana yang menghubungkan Opportunity ke pemiliknya?
  a: OwnerId di Opportunity dan Id di User. Periksa sendiri, karena key yang disarankan bisa salah meskipun pratinjaunya menampilkan baris.
- q: Mengapa field mendapat prefiks seperti Account setelah join?
  a: Dua objek sering punya nama field yang sama, seperti Id dan Name. Prefiks membedakannya dan menunjukkan asal field.
---
Jadikan Opportunity sebagai dasar, karena satu baris harus tetap satu opportunity.

1. Seret Opportunity dan Account agar bertemu di kanvas, lalu pilih untuk melakukan join. Opportunity harus berada di sisi kiri.
2. Atur tipe join ke **Lookup**. Field akun ditambahkan tanpa menambah baris.
3. Periksa key-nya: `AccountId` di kiri, `Id` di kanan. Terapkan.
4. Tambahkan User ke hasilnya dengan cara yang sama, dengan `OwnerId` di kiri.
5. Tambahkan node **Output**, beri nama dataset, pilih app-nya, dan terapkan.
6. Simpan dan jalankan recipe.

Baca key yang disarankan setiap kali. Di video, recipe mencocokkan ID milik opportunity dengan ID pengguna, yang tidak mungkin benar. Tidak ada yang mencegah Anda menyimpannya. Kolom pemiliknya hanya akan kosong.

Field dari sisi kanan mendapat prefiks, supaya nama tidak bentrok. Menyembunyikan kolom di pratinjau berbeda dengan menghapusnya dari hasil.

Tanpa node output, semua pekerjaan ini tetap berada di dalam recipe.
