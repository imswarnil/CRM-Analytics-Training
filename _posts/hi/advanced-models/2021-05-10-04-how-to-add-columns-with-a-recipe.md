---
title: नई स्टोरी के लिए रेसिपी से डेटासेट में कॉलम जोड़ें
nav: रेसिपी से कॉलम जोड़ें
description: रेसिपी से opportunities डेटासेट में तीन अतिरिक्त कॉलम join करें, उसे चलाएँ और नतीजे से दूसरी Einstein Discovery स्टोरी बनाएँ।
lang: hi
section: advanced-models
number: 4
slug: how-to-add-columns-with-a-recipe
icon: table-properties
permalink: "/hi/advanced-models/how-to-add-columns-with-a-recipe/"
video: OIrIw3kVJ9c
start: 502.9
end: 604.7
moments:
- at: 502
  label: और कॉलम क्यों जोड़ें
- at: 521
  label: रेसिपी शुरू करें
- at: 547
  label: दूसरा डेटासेट join करें
- at: 566
  label: दोहरी ID हटाएँ और चलाएँ
- at: 595
  label: दूसरी स्टोरी बनाएँ
questions:
- q: रो खोए बिना कॉलम जोड़ने के लिए कौन सा join लगाएँगे?
  a: मुख्य डेटासेट से Lookup या Left Join, किसी अनोखी key पर। Lookup एक मिलती रो लौटाता है, इसलिए रो की गिनती वही रहती है।
- q: ID कॉलम को मॉडल से बाहर क्यों रखें?
  a: वह हर रो में अलग है, इसलिए उससे कोई पैटर्न नहीं सीखा जा सकता। वह बस रन धीमा करता है और मॉडल को गुमराह कर सकता है।
links:
- title: 'Trailhead: मॉडल बनाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
पहली स्टोरी ठीक है, पर कुछ काम के कॉलम दूसरे डेटासेट में हैं: account executive, management consulting share और VCode नाम का एक कोड। रेसिपी इन्हें साथ ला सकती है।

1. opportunities डेटासेट से रेसिपी बनाएँ और साफ़ नाम दें।
2. दूसरा डेटासेट जोड़ें और opportunity ID पर match करें।
3. तीन नए कॉलम चुनें।
4. दूसरी opportunity ID हटा दें, क्योंकि आपके पास एक पहले से है।
5. रेसिपी चलाएँ और Data Manager में उसकी प्रगति देखें।
6. नया डेटासेट Analytics Studio में खोलें और उससे स्टोरी बनाएँ।

लक्ष्य दोबारा जाँचें। टूल हर बार Amount सुझाता है, इसलिए आपको फिर **Is Won: true** चुनना होगा। यह चूक गए, तो गलत सवाल पर पूरी स्टोरी मिलेगी।

आज रेसिपी एडिटर अलग दिखता है। आप Join नोड जोड़ते हैं और join टाइप खुद चुनते हैं। पहले और बाद की रो गिनती की तुलना करें: अगर बढ़ी, तो दूसरे डेटासेट में key अनोखी नहीं है।
