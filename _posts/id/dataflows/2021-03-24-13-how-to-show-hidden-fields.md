---
title: Tampilkan field tersembunyi dengan schema dataflow
description: Roles dan RolePath dari node flatten tersembunyi secara default. Tambahkan bagian schema ke JSON dataflow untuk menampilkannya, dan backup file dulu.
lang: id
section: dataflows
number: 13
slug: how-to-show-hidden-fields
nav: Schema dan backup JSON
icon: braces
permalink: "/id/dataflows/how-to-show-hidden-fields/"
video: RMf50gmKnng
start: 1214.9
end: 1348.8
moments:
- at: 1214
  label: Flatten di app sales
- at: 1238
  label: Mengapa Roles dan RolePath tersembunyi
- at: 1276
  label: Fungsi bagian schema
- at: 1303
  label: Pratinjau JSON
- at: 1325
  label: Unduh backup dulu
questions:
- q: Anda sudah flatten hierarki role tetapi tidak menemukan field Roles di lens. Mengapa?
  a: Flatten membuat dua field output sebagai system field, yang disembunyikan antarmuka. Atur isSystemField ke false untuk keduanya di bagian schema dan jalankan dataflow lagi.
- q: Apa yang Anda lakukan sebelum mengubah dataflow di produksi?
  a: Unduh file JSON-nya. Kalau perubahan merusak sesuatu, unggah file itu dan Anda kembali ke versi yang berjalan.
snippets:
- title: Buat field flatten terlihat
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "schema": {
          "objects": [
            {
              "label": "UserRoles",
              "fields": [
                { "name": "Roles", "label": "Roles", "isSystemField": false },
                { "name": "RolePath", "label": "Role Path", "isSystemField": false }
              ]
            }
          ]
        },
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath"
        }
      }
    }
---
App template sales punya node flatten yang berfungsi, jadi buka dataflow-nya dan cari "Flatten".

Setelah run Anda mungkin mengira gagal, karena Roles dan RolePath tidak muncul di lens. Keduanya ada. Flatten menandainya sebagai system field, dan antarmuka menyembunyikannya. Aturan keamanan tetap bisa memakainya.

Untuk menampilkannya, tambahkan bagian `schema` ke node. Schema mengubah cara sebuah field dideskripsikan, seperti labelnya atau apakah tersembunyi. Ia tidak mengubah data. Idenya sama dengan file metadata yang bisa diunggah bersama CSV.

Bagian ini ada di JSON, bukan di jendela node biasa. Tombol di atas memungkinkan Anda melihat pratinjau JSON, mengunduh, dan mengunggahnya.

Unduh sebelum setiap perubahan, sekecil apa pun. Hanya beberapa detik, dan itu jalan tercepat untuk kembali saat dataflow produksi berhenti berfungsi.
