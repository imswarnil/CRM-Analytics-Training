---
title: डैशबोर्ड पेज से टेबल कैसे दिखाएँ और छिपाएँ
nav: टेबल दिखाएँ-छिपाएँ
description: दो पेज को Show Details और Hide Details बटन से लिंक करें, ताकि टेबल खुलती-बंद होती लगे। फिर प्रीव्यू में दोनों बटन टेस्ट करें।
lang: hi
section: dashboard-pages
number: 3
slug: how-to-show-and-hide-a-table
icon: eye
permalink: "/hi/dashboard-pages/how-to-show-and-hide-a-table/"
video: eBN3EyA-wN8
start: 218
end: 335
moments:
- at: 218
  label: दूसरे बटन के लिए जगह बनाएँ
- at: 245
  label: Details को Summary से वापस लिंक करें
- at: 258
  label: प्रीव्यू में दोनों बटन टेस्ट करें
- at: 300
  label: इमेज को क्लिक होने लायक बनाएँ
questions:
- q: बिना कोड लिखे डैशबोर्ड पर विजेट कैसे दिखाते या छिपाते हैं?
  a: दो पेज बनाएँ जो उस विजेट को छोड़कर एक जैसे हों, और उन्हें ऐसे लिंक विजेट से जोड़ें जो लेआउट के पेज पर ले जाते हों।
- q: डैशबोर्ड पर किसी तस्वीर से दूसरा पेज कैसे खुलवाते हैं?
  a: तस्वीर को किसी container का बैकग्राउंड बनाएँ और उसके ऊपर पारदर्शी लिंक विजेट रखें। यूज़र लिंक पर क्लिक करता है पर तस्वीर देखता है।
snippets:
- title: दूसरा पेज खोलने वाला लिंक विजेट (डैशबोर्ड JSON)
  lang: json
  code: |
    "link_1": {
      "type": "link",
      "parameters": {
        "destinationType": "page",
        "destinationLink": { "name": "details" },
        "includeState": false,
        "text": "Show Details",
        "textAlignment": "center",
        "textColor": "#44A2F5",
        "fontSize": 12
      }
    }
links:
- title: 'Salesforce Developers: डैशबोर्ड JSON का उदाहरण'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-wave-designer.html
---
अब दोनों पेज बन गए हैं। कमी बस उनके बीच के रास्ते की है।

1. **Summary** पर लिंक विजेट चुनें, destination में **Page in Layout** चुनें और **Details** लें।
2. **Details** खोलें। टेबल रहने दें और बटन की जगह बनाने के लिए विजेट नीचे खिसकाएँ।
3. "Hide Details" टेक्स्ट वाला लिंक विजेट जोड़ें और उसे **Summary** पर भेजें।
4. डैशबोर्ड का प्रीव्यू करें और दोनों बटन दबाएँ।

दोनों बटन बिल्कुल एक ही जगह पर रखें। तब आँख को एक ही बटन दिखता है जिसका टेक्स्ट बदलता है, और टेबल खुलती-बंद होती लगती है।

अगर कोई बटन कुछ नहीं करता, तो पहले उसका destination जाँचें। नए लिंक विजेट पर कोई पेज सेट नहीं होता, और दूसरे पेज पर यह भूल जाना आसान है।

यही तरीका तस्वीर के साथ भी चलता है। container को बैकग्राउंड इमेज दें, उस पर पारदर्शी लिंक रखें, और इमेज पर क्लिक यूज़र को जहाँ चाहें ले जाता है।
