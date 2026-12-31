---
title: Tambahkan jumlah case ke tiap akun
nav: Case per akun
description: Join case ke akun dengan Look Up Multiple Values, register dataset, dan periksa hasilnya. Akun di kiri, case di kanan.
lang: id
section: multi-value-fields
number: 4
slug: how-to-count-cases-per-account
icon: sigma
permalink: "/id/multi-value-fields/how-to-count-cases-per-account/"
video: pjW57Q8pi70
start: 463.5
end: 716.2
moments:
- at: 463
  label: Akun di kiri, case di kanan
- at: 505
  label: Atur kedua key
- at: 560
  label: Pilih Look Up Multiple Values
- at: 573
  label: Register dan jalankan
- at: 633
  label: Jangan kelompokkan per teks terkumpul
- at: 675
  label: Periksa angkanya
questions:
- q: Anda memakai lookup nilai tunggal dari akun ke case. Apa yang ditampilkan hitungan case?
  a: Paling banyak 1 untuk tiap akun, karena hanya satu case yang cocok diambil. Operasi multinilailah yang menjumlahkan semuanya.
- q: Sebuah akun tidak punya case. Apa yang Anda dapat setelah lookup, dan apa yang dilakukan?
  a: Field-nya kosong, bukan 0. Ganti nilai kosong dengan 0 di langkah berikutnya kalau ingin ditampilkan atau dipakai menghitung.
snippets:
- title: Lookup multinilai sebagai node dataflow
  lang: json
  code: |
    "Add_Cases_To_Accounts": {
      "action": "augment",
      "parameters": {
        "operation": "LookupMultiValue",
        "left": "Load_Accounts",
        "left_key": ["Id"],
        "relationship": "Cases",
        "right": "Add_Case_Count",
        "right_key": ["AccountId"],
        "right_select": ["CaseCount"]
      }
    }
---
Sekarang case naik ke akunnya.

1. Tambahkan node **augment**.
2. **Left** adalah node akun, dengan `Id` sebagai key.
3. **Right** adalah node yang menambahkan count flag, dengan `AccountId` sebagai key.
4. Namai relationship-nya `Cases`.
5. Ambil hanya field hitungan dari sisi kanan.
6. Atur operasi ke **Look Up Multiple Values**.
7. Tambahkan node **register**, namai dataset, lalu perbarui dan jalankan dataflow.

Untuk memeriksanya, jelajahi dataset baru, kelompokkan per nama akun, dan tampilkan jumlah case count. Bandingkan dua atau tiga akun dengan Salesforce.

Langkah 6 yang membuatnya berhasil. Dengan operasi default, Look Up Single Value, job selesai tanpa error dan tiap akun menampilkan paling banyak satu case.

Di recipe Anda melakukannya dengan node Join bertipe Lookup dan opsinya untuk beberapa nilai. Aturan kiri dan kanan tetap: objek yang ingin satu barisnya ditaruh lebih dulu.
