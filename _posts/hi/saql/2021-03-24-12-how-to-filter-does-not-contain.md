---
title: 'SAQL फ़िल्टर: does not contain'
description: वीडियो के filter मेन्यू में contains है पर उसका उल्टा नहीं। contains लगाएँ, SAQL खोलें और शर्त के आगे विस्मय चिह्न लगाकर उसे पलटें।
lang: hi
section: saql
number: 12
slug: how-to-filter-does-not-contain
nav: Does not contain
icon: ban
permalink: "/hi/saql/how-to-filter-does-not-contain/"
video: i0cy9wol9Oo
start: 529.0
end: 667.9
moments:
- at: 529
  label: जो फ़िल्टर गायब है
- at: 575
  label: contains से शुरू करें
- at: 601
  label: SAQL में पलटें
- at: 627
  label: मेज़र के लिए null फ़िल्टर
questions:
- q: SAQL में "Closed" वाले सारे stage कैसे बाहर करेंगे?
  a: 'brackets में शर्त के आगे विस्मय चिह्न लगाएँ: !(''StageName'' matches "Closed")।'
- q: क्या matches operator बड़े-छोटे अक्षरों का फ़र्क करता है?
  a: नहीं। वह वैल्यू में कहीं भी टेक्स्ट ढूँढता है, अक्षर कैसे भी हों। वह wildcard या एक अक्षर की search support नहीं करता।
snippets:
- title: मैच को छोड़कर सब
  lang: saql
  code: |
    q = load "accounts";
    q = filter q by !('Industry' matches "en");
    q = group q by 'Industry';
    q = foreach q generate 'Industry' as 'Industry', count() as 'count';
links:
- title: 'SAQL guide: comparison operators'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-comparison.html
---
आपको वे सारी industry चाहिए जिनके नाम में "en" न हो। वीडियो के filter मेन्यू में equals, does not equal और contains है। "does not contain" नहीं।

ज़्यादातर काम मेन्यू से करवाएँ:

1. industry पर **contains** और अपने टेक्स्ट वाला फ़िल्टर जोड़ें।
2. पहले नतीजा देखें। सिर्फ़ वही दिखना चाहिए जो आप हटाना चाहते हैं, यहाँ Energy और Engineering।
3. SAQL mode पर जाएँ। फ़िल्टर `matches` शब्द इस्तेमाल करता है।
4. शर्त को brackets में रखें और उसके आगे विस्मय चिह्न लगाएँ।
5. क्वेरी चलाएँ और चार्ट पर लौटें।

स्टेप 2 पर समय लगाना सही है। छोटे टेक्स्ट उम्मीद से ज़्यादा मैच करते हैं। "en", "Entertainment" और "Government" में भी है। बिना देखे फ़िल्टर पलटें, तो ऐसी रो हटती हैं जिनकी कमी बाद तक किसी को नहीं खलेगी।

नंबर के लिए SAQL नहीं चाहिए। filter मेन्यू में पहले से "is null" और "is not null" है।
