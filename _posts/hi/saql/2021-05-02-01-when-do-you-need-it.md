---
title: SAQL की ज़रूरत कब पड़ती है?
description: SAQL हर CRM Analytics चार्ट के पीछे की query language है। पहले जितना हो सके कंपेयर टेबल में बनाएँ और बचे हुए के लिए ही SAQL लिखें।
lang: hi
section: saql
number: 1
slug: when-do-you-need-it
nav: SAQL कब लिखें
icon: lightbulb
permalink: "/hi/saql/when-do-you-need-it/"
video: jBpda8PQX58
start: 3
end: 157
moments:
- at: 3
  label: SAQL क्या है
- at: 28
  label: पहले कंपेयर टेबल देखें
- at: 70
  label: Running total, rank और change
- at: 125
  label: क्वेरी कहाँ चलती है
- at: 155
  label: अक्षरों का मतलब
questions:
- q: SAQL लिखने से पहले क्या आज़माते हैं?
  a: पहले साधारण चार्ट, फिर फ़ॉर्मूलों और कॉलम फ़िल्टर वाली कंपेयर टेबल। वैल्यू अकेली रो की हो और कई डैशबोर्ड को चाहिए, तो उसे रेसिपी में बनाएँ।
- q: SAQL क्वेरी कहाँ चलती है?
  a: CRM Analytics के query engine में, जब लेंस या डैशबोर्ड डेटा माँगता है। वह डेटासेट नहीं बदलती।
snippets:
- title: साधारण बार चार्ट SAQL में कैसा है
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 2000;
links:
- title: 'SAQL guide: अपनी पहली क्वेरी लिखें'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
SAQL, Salesforce Analytics Query Language का छोटा नाम है। क्लिक करके बनाया हर चार्ट पीछे SAQL बन जाता है। उसे खुद लिखने का मतलब है उस टेक्स्ट को बदलना।

कुछ लिखने से पहले कदम-दर-कदम चलें:

1. क्या साधारण चार्ट सवाल का जवाब दे सकता है?
2. नहीं, तो क्या **कंपेयर टेबल**? उसमें running total, rank, पिछली अवधि से change, sliding window और हर कॉलम का अलग फ़िल्टर है।
3. क्या वैल्यू रेसिपी में बना डेटासेट का फ़ील्ड होनी चाहिए?
4. जवाब अब भी नहीं हो, तो SAQL लें।

तब भी कंपेयर टेबल से शुरू करें। जितने कॉलम और फ़िल्टर बना सकते हैं बनाएँ, और उसके बाद SAQL व्यू खोलें। सही फ़ील्ड नाम और date फ़िल्टर मुफ़्त मिलते हैं, और आप सिर्फ़ आख़िरी हिस्सा बदलते हैं।

क्वेरी हर बार दोबारा चलती है जब कोई डैशबोर्ड खोलता या फ़िल्टर करता है। सबके लिए एक जैसी भारी कैलकुलेशन एक बार, डेटा लोड के समय करना बेहतर है।
