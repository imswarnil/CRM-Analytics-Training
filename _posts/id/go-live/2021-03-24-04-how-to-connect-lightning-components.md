---
title: Hubungkan dashboard ke Lightning component
nav: Lightning event
description: Dengan Analytics SDK, klik di dashboard bisa memperbarui Lightning component, dan component bisa memfilter dashboard di halaman yang sama.
lang: id
section: go-live
number: 4
slug: how-to-connect-lightning-components
icon: plug-zap
permalink: "/id/go-live/how-to-connect-lightning-components/"
video: "-_XMAbPTbW4"
start: 260.6
end: 338.2
moments:
- at: 260
  label: Untuk apa SDK
- at: 274
  label: Keahlian yang dibutuhkan
- at: 286
  label: Klik yang bisa didengar pihak lain
- at: 315
  label: Tempat membaca lebih lanjut
questions:
- q: Bagaimana Lightning component memasang filter pada dashboard tersemat?
  a: Ia memicu event wave:update dengan filter sebagai string JSON, developer name dashboard, dan tipe "dashboard".
- q: Kapan SDK terlalu berlebihan untuk dashboard tersemat?
  a: Saat Anda hanya perlu memfilter berdasarkan record di halaman. Komponen dashboard di Lightning App Builder punya pengaturan filter untuk itu tanpa kode.
snippets:
- title: Filter dashboard tersemat dari Aura component
  lang: js
  code: |
    ({
      showWonDeals: function (component) {
        var filter = {
          datasets: {
            opportunities: [
              { fields: ["StageName"], selection: ["Closed Won"] }
            ]
          }
        };
        var evt = $A.get("e.wave:update");
        evt.setParams({
          value: JSON.stringify(filter),
          devName: component.get("v.dashboardName"),
          type: "dashboard"
        });
        evt.fire();
      }
    })
links:
- title: 'Salesforce Developers: contoh event update'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example1.html
- title: 'Salesforce Developers: contoh event selectionChanged'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example2.html
---
Anda bisa menaruh dashboard di halaman Lightning tanpa kode. Analytics SDK untuk langkah berikutnya: saat dashboard dan komponen lain di halaman harus saling bereaksi.

Ia bekerja dengan event, ke dua arah:

- **Dari dashboard.** Pengguna memilih sebuah bar. Dashboard mengirim `wave:selectionChanged` beserta baris yang dipilih, dan komponen Anda bisa menampilkan record yang sesuai.
- **Ke dashboard.** Pengguna memilih nilai di komponen Anda. Komponen mengirim `wave:update`, dan dashboard memfilter dirinya.

Anda butuh sedikit pengembangan Salesforce untuk ini: component, event, dan JavaScript. Ini keahlian bagus untuk melengkapi pembuatan dashboard, karena sedikit orang yang menguasai keduanya.

Kalau filter tidak berefek, periksa namanya dulu. Event butuh developer name dashboard dan dataset, bukan label yang terlihat di layar. Nama yang salah biasanya tidak memberi error yang terlihat.

Coba pengaturan filter komponen dashboard standar sebelum menulis kode. Itu sudah cukup untuk banyak halaman record.
