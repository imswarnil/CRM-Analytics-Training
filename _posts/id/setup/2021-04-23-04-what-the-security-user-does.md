---
title: "Apa fungsi Analytics Security User?"
description: "Security User menjalankan pratinjau recipe dan membaca field pengguna untuk security predicate, yang menentukan baris yang dilihat tiap orang. Jangan dihapus."
lang: id
section: setup
number: 4
slug: what-the-security-user-does
nav: "Security User"
icon: lock
permalink: /id/setup/what-the-security-user-does/
video: "0UrasqsdHXU"
start: 233
end: 312
moments:
  - at: 233
    label: "Pratinjau recipe"
  - at: 265
    label: "Security predicate tingkat baris"
  - at: 294
    label: "Akses ke field pengguna kustom"
questions:
  - q: "Apa itu security predicate?"
    a: "Filter pada dataset yang menentukan baris yang dilihat tiap pengguna. Misalnya, 'OwnerId' == \"$User.Id\" hanya menampilkan record milik orang itu sendiri."
  - q: "Apa perbedaan Integration User dan Security User?"
    a: "Integration User membaca data Salesforce ke dalam CRM Analytics. Security User membaca field di objek User untuk security predicate."
snippets:
  - title: "Security predicate: hanya tampilkan record saya"
    lang: text
    code: |
      'OwnerId' == "$User.Id"
  - title: "Security predicate: record saya atau record di wilayah saya"
    lang: text
    code: |
      'OwnerId' == "$User.Id" || 'Region' == "$User.Region__c"
links:
  - title: "Trailhead: keamanan data di CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
Analytics Security User adalah pengguna khusus kedua yang dibuat Salesforce. Video ini menyebut dua tugasnya.

Yang pertama adalah pratinjau recipe. Saat membuat recipe, Anda melihat contoh baris di tiap langkah, dan Ziad menjelaskan bahwa pengguna inilah yang membacanya.

Tugas kedua lebih penting: row-level security. **Security predicate** adalah filter pada dataset. Filter ini membandingkan kolom di data dengan field milik orang yang melihat. Karena itu, dua orang bisa membuka dashboard yang sama, tetapi yang satu melihat 1.000 baris dan yang lain 2.000.

Untuk membandingkannya, CRM Analytics membaca objek User lewat Security User. Field pengguna standar langsung bisa dipakai. Kalau predicate Anda memakai field kustom, misalnya wilayah pengguna, beri dulu Security User akses baca ke field itu.

Jangan pernah menghapus pengguna ini. Tab Cuplikan kode berisi dua predicate untuk memulai. Sisi kiri adalah kolom dataset, sisi kanan adalah field pengguna.
