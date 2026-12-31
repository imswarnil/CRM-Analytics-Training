---
title: Buka record Salesforce dari dashboard
description: 'Atur action pada nama opportunity: pilih objek, field dataset berisi ID record, dan apakah pengguna bisa membuka record atau menjalankan quick action.'
lang: id
section: dashboard-actions
number: 2
slug: how-to-open-a-salesforce-record
nav: Buka record
icon: external-link
permalink: "/id/dashboard-actions/how-to-open-a-salesforce-record/"
video: vr5qqwdUbac
start: 169.5
end: 283.0
moments:
- at: 169
  label: Pilih field yang diklik pengguna
- at: 183
  label: Pilih objek yang dibuka
- at: 197
  label: Dataset harus menyimpan ID record
- at: 223
  label: Display fields
- at: 247
  label: Buka record atau jalankan quick action
questions:
- q: Sebuah action tidak membuka apa pun atau membuka record yang salah. Apa yang diperiksa dulu?
  a: Periksa field ID record di pengaturan action. Isinya harus ID dari objek yang Anda pilih, misalnya Opportunity ID untuk Opportunity.
- q: Bisakah pengguna mengedit record lewat action di dashboard tanpa punya akses ke record itu?
  a: Tidak. Action berjalan dengan akses Salesforce milik pengguna sendiri. Kalau mereka tidak bisa membuka atau mengedit record di Salesforce, action tidak mengubahnya.
snippets:
- title: Pengaturan untuk nama opportunity
  lang: text
  code: |
    Dataset field:              Opportunity Name
    Salesforce object:          Opportunity
    Record ID field:            Opportunity ID
    Display fields:             Opportunity Name
    Open Salesforce record:     on
    Perform Salesforce actions: all actions
---
Tujuannya: setiap kali orang melihat nama opportunity, mereka bisa langsung menuju opportunity itu.

Di **Configure Actions**, pilih field Name dan isi panelnya:

1. **Salesforce object**: tipe record yang ingin dibuka, di sini Opportunity.
2. **Record ID field**: field di dataset yang menyimpan ID record itu, di sini Opportunity ID.
3. **Display fields**: apa yang ditampilkan kalau pengguna harus memilih di antara beberapa record. Di sini satu nama mengarah ke satu opportunity, jadi nama saja cukup.
4. **Open Salesforce record**: nyalakan.
5. **Perform Salesforce actions**: izinkan semua quick action objek itu, atau pilih beberapa.

Ada juga opsi untuk record di beberapa org dan untuk URL kustom dengan nilai dari baris.

Sebagian besar kegagalan berasal dari ID. Kalau recipe membuang Opportunity ID untuk menghemat ruang, action tidak punya apa pun untuk dibuka. Simpan field ID di dataset meskipun tidak ada chart yang menampilkannya.
