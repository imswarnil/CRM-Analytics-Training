---
title: SAQL में offset और union से Top 10 और Other
description: दस सबसे बड़े account दिखाएँ और बाकी सबको Other नाम के एक बार में रखें। पहले हिस्से को limit, बाकी को offset और जोड़ने को union लें।
lang: hi
section: saql
number: 13
slug: how-to-show-top-10-and-other
nav: Top 10 और Other
icon: trophy
permalink: "/hi/saql/how-to-show-top-10-and-other/"
video: i0cy9wol9Oo
start: 668.7
end: 944.5
moments:
- at: 668
  label: 'सवाल: टॉप दस और बाकी'
- at: 743
  label: 'पहला हिस्सा: limit 10'
- at: 768
  label: डेटासेट एक बार ही load करें
- at: 809
  label: 'दूसरा हिस्सा: offset 10'
- at: 862
  label: बाकी को Other में रखें
- at: 911
  label: दोनों जोड़ें और चार्ट बनाएँ
questions:
- q: order, offset और limit किस क्रम में आते हैं?
  a: पहले order, फिर offset, फिर limit। सॉर्ट क्रम के बिना offset का कोई मतलब नहीं, क्योंकि छोड़ी रो कोई भी हो सकती हैं।
- q: '"Other" के बिना Top 10 चार्ट कभी-कभी भ्रामक क्यों होता है?'
  a: यूज़र नहीं देख पाता कि कितना गायब है। दस account ज़्यादातर बिज़नेस हो सकते हैं या उसका छोटा हिस्सा।
- q: group by all क्या करता है?
  a: वह सारी रो एक ग्रुप में रखता है, इसलिए aggregate टोटल की एक रो लौटाते हैं।
snippets:
- title: दस सबसे बड़े account और Other
  lang: saql
  code: |
    data = load "opportunities";
    top10 = group data by 'Account.Name';
    top10 = foreach top10 generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    top10 = order top10 by 'sum_Amount' desc;
    top10 = limit top10 10;
    rest = group data by 'Account.Name';
    rest = foreach rest generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    rest = order rest by 'sum_Amount' desc;
    rest = offset rest 10;
    rest = group rest by all;
    rest = foreach rest generate "Other" as 'Account', sum('sum_Amount') as 'sum_Amount';
    final = union top10, rest;
links:
- title: 'SAQL guide: offset'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-offset.html
---
टॉप दस चार्ट बाकी बिज़नेस छिपा देता है। एक और बार, "Other", दिखाता है कि वह बाकी कितना बड़ा है।

1. डेटासेट एक बार load करें और उस stream को अपना नाम दें।
2. **पहला हिस्सा।** account से ग्रुप करें, amount जोड़ें, बड़े से छोटे सॉर्ट करें और `limit` से दस रो लें।
3. **दूसरा हिस्सा।** वही ग्रुपिंग और सॉर्टिंग करें, पर `offset` से पहली दस रो छोड़ दें।
4. जो बचा उसे एक ग्रुप में रखें और "Other" कहें।
5. `union` से दोनों हिस्से जोड़ें।

दोनों हिस्सों का सॉर्ट क्रम एक होना चाहिए। वरना कोई account टॉप दस और "Other" दोनों में, या किसी में नहीं, आ सकता है।

फ़ील्ड के नाम भी एक होने चाहिए, वरना `union` उन्हें मिला नहीं सकता।

offset आसानी से टेस्ट कर सकते हैं: उसे 9 करें और दसवाँ account बाकी में पहले के रूप में दिखना चाहिए। 10 पर लौटाएँ और वह गायब।
