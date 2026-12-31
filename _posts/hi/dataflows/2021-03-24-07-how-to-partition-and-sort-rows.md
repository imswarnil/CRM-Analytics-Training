---
title: computeRelative में रो को partition और सॉर्ट करें
description: रो ग्रुप और सॉर्ट न हों तो computeRelative गलत जवाब देता है। edgemart से CSV डेटासेट लोड करें, opportunity से partition और तारीख़ से क्रम दें।
lang: hi
section: dataflows
number: 7
slug: how-to-partition-and-sort-rows
nav: Partition और सॉर्ट क्रम
icon: list-ordered
permalink: "/hi/dataflows/how-to-partition-and-sort-rows/"
video: fiVVRLc58Yw
start: 1309.2
end: 1514.8
moments:
- at: 1309
  label: रो का क्रम क्यों मायने रखता है
- at: 1332
  label: अलग डेटाफ़्लो बनाएँ
- at: 1343
  label: edgemart से CSV डेटासेट लोड करें
- at: 1402
  label: partition और क्रम चुनें
- at: 1443
  label: नतीजा स्प्रेडशीट में देखें
questions:
- q: computeRelative में partition by और order by क्या करते हैं?
  a: partition by एक चीज़, जैसे एक opportunity, की रो को साथ रखता है। order by उस ग्रुप के अंदर रो सॉर्ट करता है, ताकि previous और next का साफ़ मतलब हो।
- q: partition की पहली रो के लिए previous() क्या लौटाता है?
  a: उससे पहले कोई रो नहीं, इसलिए null या आपका सेट किया default मिलता है। वह दूसरे partition से कभी रो नहीं लेता।
snippets:
- title: opportunity से ग्रुप, सबसे पुरानी रो पहले
  lang: json
  code: |
    {
      "Add_Previous_Values": {
        "action": "computeRelative",
        "parameters": {
          "source": "Load_Snapshots",
          "partitionBy": ["OpportunityId"],
          "orderBy": [
            { "name": "SnapshotDate", "direction": "asc" }
          ],
          "computedFields": [
            {
              "name": "PrevStage",
              "label": "Previous Stage",
              "expression": {
                "sourceField": "Stage",
                "offset": "previous()",
                "default": "N/A"
              }
            }
          ]
        }
      }
    }
---
जब तक रो क्रम में न हों, "previous" का कोई मतलब नहीं। अपलोड की फ़ाइल महीने से सॉर्ट है, इसलिए किसी opportunity के ऊपर की रो दूसरी opportunity की है। कोई फ़ील्ड जोड़ने से पहले इसे ठीक करें।

1. इस एक्सरसाइज़ के लिए नया डेटाफ़्लो बनाएँ।
2. edgemart नोड जोड़ें और CSV डेटासेट चुनें। वह इस डेटाफ़्लो में नहीं बना, इसलिए उसे लोड करना पड़ता है।
3. उस नोड को source बनाकर computeRelative नोड जोड़ें।
4. **Partition by** में opportunity रखें।
5. **Order by** में स्नैपशॉट की तारीख़ रखें, ascending।

इसे स्प्रेडशीट सॉर्ट करना समझें। पहली opportunity की सारी रो साथ आती हैं, सबसे पुरानी ऊपर, फिर दूसरी की सारी रो।

हर ग्रुप की पहली रो के पहले कुछ नहीं होता। फ़ील्ड को "N/A" जैसा default दें, ताकि वह खाली न रहे।

हमारी फ़ाइल opportunity का नाम इस्तेमाल करती है। असली डेटा में record ID लें, क्योंकि दो डील का नाम एक हो सकता है और वे एक ग्रुप में मिल जाएँगी।
