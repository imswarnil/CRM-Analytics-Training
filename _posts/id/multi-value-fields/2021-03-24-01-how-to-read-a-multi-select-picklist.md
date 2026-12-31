---
title: Baca picklist multi-pilih ke dalam dataset
nav: Picklist multi-pilih
description: Tandai picklist multi-pilih sebagai multinilai dan atur pemisahnya, supaya CRM Analytics menghitung tiap pilihan, bukan seluruh teks sebagai satu nilai.
lang: id
section: multi-value-fields
number: 1
slug: how-to-read-a-multi-select-picklist
icon: list-checks
permalink: "/id/multi-value-fields/how-to-read-a-multi-select-picklist/"
video: pjW57Q8pi70
start: 3.5
end: 101.6
moments:
- at: 3
  label: Dari mana field ini berasal
- at: 43
  label: Edit field di dataflow
- at: 77
  label: Atur pemisah
questions:
- q: Chart berdasarkan picklist multi-pilih menampilkan bar seperti "Email;Phone". Bagaimana memperbaikinya?
  a: Beri tahu CRM Analytics bahwa field itu multinilai dan berikan pemisahnya, titik koma untuk picklist Salesforce. Tiap pilihan lalu menjadi nilai tersendiri.
- q: Mengapa chart yang dikelompokkan per field multinilai bisa berjumlah lebih dari total?
  a: Record dengan dua pilihan dihitung sekali di bawah tiap pilihan. Tiap bar benar satu per satu, tetapi tidak bisa dijumlahkan.
snippets:
- title: Field multinilai di node digest sebuah dataflow
  lang: json
  code: |
    "Load_Accounts": {
      "action": "sfdcDigest",
      "parameters": {
        "object": "Account",
        "fields": [
          { "name": "Id" },
          { "name": "Name" },
          {
            "name": "Interests__c",
            "isMultiValue": true,
            "multiValueSeparator": ";"
          }
        ]
      }
    }
links:
- title: 'Salesforce Developers: field multinilai di SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-multivalue.html
---
Sebagian field menampung lebih dari satu nilai dalam satu record: picklist multi-pilih, daftar anggota tim, atau kolom CSV berisi nama yang dipisah koma.

Tanpa bantuan, CRM Analytics membaca field seperti itu sebagai satu teks panjang. "Customer;Partner" menjadi nilai tersendiri, di samping "Customer" dan "Partner", dan filter pada Customer melewatkan record itu.

Perbaikannya dilakukan di tempat objek dibaca, di dataflow:

1. Buka node digest objek itu.
2. Masuk ke field yang dipilih dan edit yang Anda mau.
3. Tandai sebagai multinilai.
4. Masukkan pemisahnya. Untuk picklist multi-pilih Salesforce, titik koma.

Sekarang record dengan dua pilihan ditemukan di keduanya. Kalau satu record berisi "Customer" dan yang lain "Customer;Client", hitungan untuk Customer memberi dua.

Dataset builder yang sederhana tidak punya pengaturan ini, jadi Anda butuh editor dataflow. Periksa pemisahnya dengan record nyata, karena pemisah yang salah tidak memberi error dan teks panjangnya tetap ada.
