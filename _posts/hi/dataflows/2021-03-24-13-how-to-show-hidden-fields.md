---
title: डेटाफ़्लो schema से छिपे फ़ील्ड कैसे दिखाएँ
description: flatten नोड के Roles और RolePath default में छिपे होते हैं। उन्हें दिखाने के लिए डेटाफ़्लो JSON में schema सेक्शन जोड़ें, और पहले फ़ाइल का बैकअप लें।
lang: hi
section: dataflows
number: 13
slug: how-to-show-hidden-fields
nav: Schema और JSON बैकअप
icon: braces
permalink: "/hi/dataflows/how-to-show-hidden-fields/"
video: RMf50gmKnng
start: 1214.9
end: 1348.8
moments:
- at: 1214
  label: sales ऐप में flatten
- at: 1238
  label: Roles और RolePath क्यों छिपे हैं
- at: 1276
  label: schema सेक्शन क्या करता है
- at: 1303
  label: JSON का प्रीव्यू
- at: 1325
  label: पहले बैकअप डाउनलोड करें
questions:
- q: आपने role hierarchy को flatten किया पर लेंस में Roles फ़ील्ड नहीं मिलता। क्यों?
  a: flatten अपने दो आउटपुट फ़ील्ड system फ़ील्ड के रूप में बनाता है, जिन्हें इंटरफ़ेस छिपाता है। schema सेक्शन में उनके लिए isSystemField को false करें और डेटाफ़्लो दोबारा चलाएँ।
- q: प्रोडक्शन में डेटाफ़्लो बदलने से पहले क्या करते हैं?
  a: उसकी JSON फ़ाइल डाउनलोड करें। अगर बदलाव कुछ तोड़े, तो वह फ़ाइल अपलोड करें और आप चलते हुए वर्ज़न पर लौट आते हैं।
snippets:
- title: flatten के फ़ील्ड दिखाएँ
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
sales टेम्पलेट ऐप में चलता हुआ flatten नोड है, इसलिए उसका डेटाफ़्लो खोलें और "Flatten" ढूँढें।

रन के बाद लग सकता है कि वह फ़ेल हुआ, क्योंकि Roles और RolePath लेंस में नहीं दिखते। वे हैं। flatten उन्हें system फ़ील्ड मार्क करता है, और इंटरफ़ेस वे छिपाता है। security rules अब भी उन्हें इस्तेमाल कर सकते हैं।

उन्हें दिखाने के लिए नोड में `schema` सेक्शन जोड़ें। schema बदलता है कि फ़ील्ड का वर्णन कैसा हो, जैसे उसका लेबल या छिपा होना। वह डेटा नहीं बदलता। यह वही आइडिया है जो CSV के साथ अपलोड होने वाली metadata फ़ाइल का है।

यह हिस्सा आपको साधारण नोड विंडो में नहीं, JSON में मिलेगा। ऊपर के बटन से JSON का प्रीव्यू, डाउनलोड और अपलोड कर सकते हैं।

हर बदलाव से पहले उसे डाउनलोड करें, छोटे से भी। कुछ सेकंड लगते हैं, और प्रोडक्शन डेटाफ़्लो रुकने पर लौटने का यह सबसे तेज़ रास्ता है।
