---
title: रेसिपी में role hierarchy को flatten करें
nav: रोल flatten करें
description: UserRole पर Flatten transformation से किसी रोल के ऊपर के सारे रोल लिस्ट करें। जानें कि दो नए कॉलम में क्या है और रिकॉर्ड खुद शामिल करने से क्या बदलता है।
lang: hi
section: recipes
number: 16
slug: how-to-flatten-the-role-hierarchy
icon: network
permalink: "/hi/recipes/how-to-flatten-the-role-hierarchy/"
video: r3jIhCy0wcw
start: 32.6
end: 280.9
moments:
- at: 32
  label: parent से पूरे path तक
- at: 88
  label: User Role ऑब्जेक्ट लोड करें
- at: 127
  label: Flatten चुनें
- at: 153
  label: record ID शामिल करें या नहीं
- at: 178
  label: दो नए कॉलम को नाम दें
- at: 240
  label: preview क्या दिखाता है
questions:
- q: flatten दो कॉलम देता है। फ़र्क क्या है?
  a: Hierarchy Nodes हर ancestor की एक ID वाला multi-value फ़ील्ड है, और security predicate वही लेता है। Hierarchy Path लोगों के पढ़ने के लिए slash वाला सादा टेक्स्ट है।
- q: flatten की role hierarchy में record ID शामिल करें तो क्या बदलता है?
  a: हर रोल अपनी ही लिस्ट का हिस्सा होता है। उस लिस्ट पर predicate हो, तो एक रोल के लोग एक-दूसरे के रिकॉर्ड देख सकते हैं।
links:
- title: 'Salesforce Blogger: रेसिपी से account hierarchy को flatten करें'
  url: https://www.salesforceblogger.com/2022/07/13/multi-level-account-hierarchy-flatten-aggregate-join-transform-and-report/
---
रोल C, B को रिपोर्ट करता है, और B, A को। Salesforce सिर्फ़ सीधा parent रखता है। सिक्योरिटी को पूरी chain चाहिए, ताकि A और B दोनों C की चीज़ें देख सकें।

1. रेसिपी बनाएँ और **User Role** ऑब्जेक्ट लोड करें। तीन फ़ील्ड चाहिए: ID, name और parent role ID। लिस्ट में न हो, तो पहले डेटा सिंक में जोड़ें।
2. Transform नोड जोड़ें और रोल का **ID** कॉलम चुनें।
3. **Flatten** पर क्लिक करें और parent कॉलम के रूप में parent role ID चुनें।
4. तय करें कि रोल की अपनी ID लिस्ट में हो या नहीं।
5. दो नए कॉलम को नाम दें और Apply पर क्लिक करें।

एक कॉलम multi-value लिस्ट है। दूसरा वही chain टेक्स्ट के रूप में, slash के साथ। हो सकता है preview लिस्ट में सिर्फ़ एक ID दिखाए। जाँचने को path पढ़ें।

ID वाला कॉलम यूज़र को उलझाता है, इसलिए उसे छिपाने को system field मार्क करें।

parent account या अपने parent की ओर इशारा करने वाले किसी भी ऑब्जेक्ट पर यही स्टेप चलते हैं।
