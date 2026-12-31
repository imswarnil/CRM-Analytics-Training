---
title: कुछ यूज़र को डेटासेट की सारी रो कैसे दिखाएँ
nav: सब कुछ देखने वाले यूज़र
description: 'रोल बदले बिना दस लोगों को पूरा एक्सेस दें: यूज़र पर एक फ़ील्ड, डेटासेट में एक स्थिर फ़ील्ड और predicate में एक और लाइन।'
lang: hi
section: security
number: 5
slug: how-to-let-some-users-see-all-rows
icon: scan-eye
permalink: "/hi/security/how-to-let-some-users-see-all-rows/"
video: bMAmFPI1qLY
start: 477.1
end: 603.8
moments:
- at: 477
  label: किसे सब कुछ देखना है
- at: 501
  label: User ऑब्जेक्ट में फ़ील्ड जोड़ें
- at: 537
  label: दस लोगों के लिए सेट करें
- at: 549
  label: हर रो में वही वैल्यू जोड़ें
questions:
- q: role hierarchy में नीचे वाले एनालिस्ट को हर रो देखनी है। नए रोल के बिना कैसे करेंगे?
  a: User पर एक फ़ील्ड जोड़ें जो ऐसे लोगों को मार्क करे, हर रो पर एक ही वैल्यू वाला स्थिर फ़ील्ड जोड़ें, और predicate में "or" से दोनों की तुलना करें।
- q: predicate User का कस्टम फ़ील्ड इस्तेमाल करता है और अब क्वेरी फ़ेल होती हैं। क्या जाँचेंगे?
  a: Analytics Cloud Security User के पास उस फ़ील्ड का read एक्सेस होना चाहिए, क्योंकि CRM Analytics उसे उसी यूज़र से पढ़ता है।
snippets:
- title: owner, role hierarchy या पूरा एक्सेस
  lang: text
  code: '''OwnerId'' == "$User.Id" || ''Owner.Role.Roles'' == "$User.UserRoleId" || ''SeeAll'' == "$User.See_All_Data__c"

    '
---
ज़्यादातर कंपनियों में कुछ लोगों को सब कुछ देखना होता है, भले वे सबसे ऊपर न हों: ऑपरेशन एनालिस्ट, फ़ाइनेंस पार्टनर, एडमिन। इसके लिए उन्हें role hierarchy में न खिसकाएँ। एक flag इस्तेमाल करें।

1. **User** ऑब्जेक्ट में एक फ़ील्ड जोड़ें, जैसे `See_All_Data__c`।
2. दस लोगों के लिए उसे `Yes` रखें और बाकी के लिए खाली।
3. रेसिपी या डेटाफ़्लो में **हर** रो पर `Yes` वैल्यू वाला फ़ील्ड `SeeAll` जोड़ें।
4. predicate में तीसरी शर्त जोड़ें: रो का `SeeAll`, यूज़र के `See_All_Data__c` के बराबर हो।

हर रो Yes कहती है। दस लोगों के लिए शर्त हर रो पर true है, इसलिए उन्हें सब दिखती हैं। बाकी सब के लिए false है, और owner व रोल की शर्तें पहले की तरह फ़ैसला करती हैं।

Security User को नए फ़ील्ड का read एक्सेस दें, वरना predicate उसे पढ़ नहीं सकता।

flag बदलने के बाद उस व्यक्ति को लॉग आउट करके दोबारा लॉग इन करना पड़ता है। वैल्यू हर session में एक बार पढ़ी जाती है।
