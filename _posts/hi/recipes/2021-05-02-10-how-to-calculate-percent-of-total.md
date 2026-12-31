---
title: Aggregate नोड से account टोटल का प्रतिशत
nav: टोटल का प्रतिशत
description: Aggregate नोड से opportunity को account के हिसाब से जोड़ें, टोटल हर रो पर लुकअप करें और account में हर डील का हिस्सा निकालें।
lang: hi
section: recipes
number: 10
slug: how-to-calculate-percent-of-total
icon: percent
permalink: "/hi/recipes/how-to-calculate-percent-of-total/"
video: spvKiA4n-w4
start: 174.3
end: 546.0
moments:
- at: 174
  label: हर रो पर जो टोटल चाहिए
- at: 213
  label: amount को account से aggregate करें
- at: 251
  label: डेटासेट दूसरी बार लोड करें
- at: 289
  label: टोटल लुकअप करें
- at: 369
  label: प्रतिशत निकालें
- at: 496
  label: aggregate डेटा के दूसरे इस्तेमाल
questions:
- q: Aggregate नोड के बाद लुकअप सुरक्षित क्यों है?
  a: aggregate में हर ग्रुप की ठीक एक रो होती है। लुकअप को एक मैच मिलता है, इसलिए कोई रो न खोती है न दोहराती है।
- q: डैशबोर्ड को aggregate किया डेटासेट कब देंगे?
  a: जब यूज़र टीम का टोटल देख सकें पर पीछे की डील नहीं, या जब डिटेल की ज़रूरत न हो और कम रो से क्वेरी तेज़ हो।
---
एक account की 50, 100 और 50 की तीन डील हैं। हर डील के बगल में आपको account का टोटल 200 चाहिए, ताकि 25, 50 और 25 प्रतिशत दिखा सकें।

1. opportunity डेटासेट लोड करें और **Aggregate** नोड जोड़ें। amount जोड़ें और रो को account ID से ग्रुप करें।
2. वही डेटासेट दूसरे इनपुट के रूप में फिर लोड करें। इसमें सारी डील रहती हैं।
3. डील left में रखकर उन्हें join करें। account ID पर लुकअप लें और टोटल को prefix दें।
4. फ़ॉर्मूला जोड़ें: amount भागे टोटल, गुणे 100।
5. output नोड जोड़ें और रेसिपी चलाएँ।

नाम से नहीं, ID से ग्रुप करें। "Acme" नाम के दो account एक टोटल साझा कर लेंगे।

जितना जल्दी हो टोटल का नाम बदलें। "Sum of Amount" यह नहीं बताता कि वह किस लेवल का है।

account टोटल अब हर डील पर दोहरा रहा है, इसलिए वह कॉलम जोड़ने से बहुत ज़्यादा आता है। सिर्फ़ प्रतिशत चाहिए तो उसे डेटासेट से छिपा दें।
