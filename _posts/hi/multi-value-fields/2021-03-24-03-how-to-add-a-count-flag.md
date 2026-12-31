---
title: डेटाफ़्लो में case की रो में count flag कैसे जोड़ें
nav: count flag जोड़ें
description: हर case को वैल्यू 1 वाला फ़ील्ड दें। जब case अपने अकाउंट तक जुड़ते हैं, तो इन एक-एक का जोड़ ही case की गिनती होता है।
lang: hi
section: multi-value-fields
number: 3
slug: how-to-add-a-count-flag
icon: list-plus
permalink: "/hi/multi-value-fields/how-to-add-a-count-flag/"
video: pjW57Q8pi70
start: 278.6
end: 463.5
moments:
- at: 278
  label: 'लक्ष्य: हर अकाउंट के case'
- at: 319
  label: अकाउंट और case लोड करें
- at: 361
  label: compute expression जोड़ें
- at: 402
  label: वैल्यू हमेशा 1 क्यों
- at: 444
  label: scale, default और सेव
questions:
- q: अगर लुकअप सिर्फ़ नंबर जोड़ सकता है, तो चाइल्ड रिकॉर्ड कैसे गिनेंगे?
  a: हर चाइल्ड रो में वैल्यू 1 वाला न्यूमेरिक फ़ील्ड जोड़ें। एक-एक को जोड़ने से रो की संख्या मिलती है।
- q: डेटाफ़्लो में computeExpression और computeRelative में क्या फ़र्क है?
  a: computeExpression एक रो के फ़ील्ड पर काम करता है। computeRelative उसी ग्रुप की दूसरी रो देख सकता है, जैसे पिछली वैल्यू।
snippets:
- title: डेटाफ़्लो नोड के रूप में flag
  lang: json
  code: |
    "Add_Case_Count": {
      "action": "computeExpression",
      "parameters": {
        "source": "Load_Cases",
        "mergeWithSource": true,
        "computedFields": [
          {
            "name": "CaseCount",
            "label": "Case Count",
            "type": "Numeric",
            "precision": 18,
            "scale": 0,
            "defaultValue": "1",
            "saqlExpression": "1"
          }
        ]
      }
    }
---
लक्ष्य है अकाउंट का ऐसा डेटासेट जिसमें हर अकाउंट को पता हो कि उसके कितने case हैं। लुकअप नंबर जोड़ सकता है पर गिन नहीं सकता, इसलिए पहले हम उसे जोड़ने के लिए कुछ देते हैं।

1. नया डेटाफ़्लो बनाएँ।
2. Accounts डेटासेट लोड करने वाला **edgemart** नोड जोड़ें, और Cases के लिए दूसरा। दोनों Sales Analytics ऐप से आते हैं। API name से सर्च करें, जो लेबल से अलग हो सकता है।
3. cases को source बनाकर **computeExpression** नोड जोड़ें।
4. एक न्यूमेरिक फ़ील्ड जोड़ें, जैसे `CaseCount`, expression `1` के साथ।
5. scale 0 और default 1 रखें, फिर सेव करें।

अब हर case की रो में एक "1" है। अगर अकाउंट A1 के तीन case हैं, तो A1 पर तीन "1" मिलेंगे और तीन बनाएँगे।

रेसिपी में आप यही formula फ़ील्ड से कर सकते हैं, या flag छोड़कर **Aggregate** नोड इस्तेमाल कर सकते हैं जो हर अकाउंट की रो गिनता है।
