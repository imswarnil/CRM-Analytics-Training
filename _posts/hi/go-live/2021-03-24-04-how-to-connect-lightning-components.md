---
title: डैशबोर्ड को Lightning कंपोनेंट से कैसे जोड़ें
nav: Lightning इवेंट
description: Analytics SDK से डैशबोर्ड पर क्लिक किसी Lightning कंपोनेंट को अपडेट कर सकता है, और कंपोनेंट उसी पेज के डैशबोर्ड को फ़िल्टर कर सकता है।
lang: hi
section: go-live
number: 4
slug: how-to-connect-lightning-components
icon: plug-zap
permalink: "/hi/go-live/how-to-connect-lightning-components/"
video: "-_XMAbPTbW4"
start: 260.6
end: 338.2
moments:
- at: 260
  label: SDK किस काम का है
- at: 274
  label: कौन सी स्किल चाहिए
- at: 286
  label: ऐसा क्लिक जिसे दूसरे सुन सकें
- at: 315
  label: और कहाँ पढ़ें
questions:
- q: Lightning कंपोनेंट एम्बेड किए डैशबोर्ड पर फ़िल्टर कैसे लगा सकता है?
  a: वह wave:update इवेंट भेजता है, जिसमें JSON स्ट्रिंग के रूप में फ़िल्टर, डैशबोर्ड का developer name और टाइप "dashboard" होता है।
- q: एम्बेड किए डैशबोर्ड के लिए SDK कब ज़रूरत से ज़्यादा है?
  a: जब सिर्फ़ पेज के रिकॉर्ड से फ़िल्टर करना हो। Lightning App Builder के डैशबोर्ड कंपोनेंट में इसके लिए फ़िल्टर सेटिंग है, कोड नहीं चाहिए।
snippets:
- title: Aura कंपोनेंट से एम्बेड डैशबोर्ड फ़िल्टर करें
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
- title: 'Salesforce Developers: update इवेंट का उदाहरण'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example1.html
- title: 'Salesforce Developers: selectionChanged इवेंट का उदाहरण'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example2.html
---
आप बिना कोड के डैशबोर्ड को Lightning पेज पर रख सकते हैं। Analytics SDK अगले कदम के लिए है: जब डैशबोर्ड और पेज के दूसरे कंपोनेंट को एक-दूसरे पर प्रतिक्रिया देनी हो।

यह इवेंट से काम करता है, दोनों दिशाओं में:

- **डैशबोर्ड से।** यूज़र कोई बार चुनता है। डैशबोर्ड चुनी हुई रो के साथ `wave:selectionChanged` भेजता है, और आपका कंपोनेंट मिलता रिकॉर्ड दिखा सकता है।
- **डैशबोर्ड की ओर।** यूज़र आपके कंपोनेंट में कोई वैल्यू चुनता है। वह `wave:update` भेजता है, और डैशबोर्ड खुद को फ़िल्टर करता है।

इसके लिए थोड़ा Salesforce development चाहिए: कंपोनेंट, इवेंट और JavaScript। डैशबोर्ड बनाने के साथ यह अच्छी स्किल है, क्योंकि दोनों पक्ष कम लोग जानते हैं।

जब फ़िल्टर कुछ न करे, तो पहले नाम जाँचें। इवेंट को डैशबोर्ड और डेटासेट का developer name चाहिए, स्क्रीन पर दिखने वाले लेबल नहीं। गलत नाम पर आम तौर पर कोई एरर नहीं दिखता।

कोड लिखने से पहले स्टैंडर्ड डैशबोर्ड कंपोनेंट की फ़िल्टर सेटिंग आज़माएँ। कई रिकॉर्ड पेज के लिए वह काफ़ी है।
