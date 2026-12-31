---
title: चार्ट का मेज़र और सॉर्ट क्रम कैसे बाइंड करें
description: custom query मेज़र को दो कॉलम में रखती है, फ़ंक्शन और फ़ील्ड। दोनों को row से बाइंड करें, फिर सॉर्ट नाम को टेक्स्ट के रूप में, ताकि पूरा चार्ट बदले।
lang: hi
section: bindings
number: 28
slug: how-to-bind-measure-and-sort-order
nav: मेज़र और सॉर्ट
icon: arrow-down-narrow-wide
permalink: "/hi/bindings/how-to-bind-measure-and-sort-order/"
video: "-PB3oVmmQy8"
start: 1187.8
end: 1509.0
moments:
- at: 1187
  label: मेज़र अब भी तय है
- at: 1208
  label: मेज़र के लिए row इस्तेमाल करें
- at: 1252
  label: फ़ंक्शन और फ़ील्ड
- at: 1310
  label: selection, object, कॉपी
- at: 1353
  label: सॉर्ट को टेक्स्ट के रूप में बाइंड करें
- at: 1469
  label: पूरा toggle टेस्ट करें
questions:
- q: row मेज़र के लिए क्यों चलता है पर फ़िल्टर के लिए नहीं?
  a: measures property लिस्ट की लिस्ट है, और row बिल्कुल वही लौटाता है। फ़िल्टर को एक सीधी लिस्ट चाहिए।
- q: मेज़र बाइंड करने के बाद चार्ट सिर्फ़ एक विकल्प पर फ़ेल होता है। कहाँ देखेंगे?
  a: सॉर्ट देखें। हो सकता है वह अब भी दूसरे विकल्प के मेज़र का नाम ले रहा हो, जो अभी क्वेरी में नहीं है।
snippets:
- title: मेज़र को फ़ंक्शन और फ़ील्ड चाहिए
  lang: json
  code: '"measures": "{{row(Static_1.selection, [0], [\"measure_function\", \"measure_field\"]).asObject()}}"

    '
- title: सॉर्ट को एक नाम चाहिए
  lang: js
  code: '{{cell(Static_1.selection, 0, "sort_by").asString()}}

    '
links:
- title: Measure interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
चार्ट के दो हिस्से अब भी तय हैं: मेज़र और सॉर्ट।

**मेज़र।** custom query मेज़र को दो कॉलम में रखती है, फ़ंक्शन और फ़ील्ड। दोनों चाहिए, इसलिए **row** चुनें, फिर फ़ंक्शन कॉलम और उसके बाद फ़ील्ड कॉलम। क्रम मायने रखता है, क्योंकि क्वेरी को पहले फ़ंक्शन चाहिए। नतीजा लिस्ट की लिस्ट है, जो `measures` में होती है। selection और object चुनें, कॉपी करें, और ब्रैकेट सहित पूरी वैल्यू बदलें।

**सॉर्ट।** यहाँ आप सिर्फ़ मौजूदा कोट्स के अंदर का एक नाम बदलते हैं, जैसे `sum_Amount`। टेक्स्ट के रूप में एक वैल्यू काफ़ी है: `cell`, रो 0, कॉलम `sort_by`, as string। ब्रैकेट और कोट्स जैसे हैं वैसे रहने दें।

यह बाइंडिंग का मुख्य नियम एक बार फिर दिखाता है। देखें कि आप क्या बदल रहे हैं, और वही आकार लौटाने वाला फ़ंक्शन चुनें।

सेव करने के बाद एक क्लिक ग्रुपिंग, मेज़र और क्रम बदलता है। यही पैटर्न टॉप पाँच और बॉटम पाँच के बीच बदल सकता है, या टेबल के कॉलम बदल सकता है।
