---
title: SAQL में बिना opportunity वाले accounts की लिस्ट
description: मिली लिस्ट को is null पर फ़िल्टर करें, helper कॉलम हटाएँ और नतीजा जाँचें। आज anti join कम लाइनों में वही लिस्ट देता है।
lang: hi
section: saql
number: 11
slug: how-to-list-accounts-without-opportunities
nav: सिर्फ़ कमी रखें
icon: filter-x
permalink: "/hi/saql/how-to-list-accounts-without-opportunities/"
video: i0cy9wol9Oo
start: 304.8
end: 528.9
moments:
- at: 304
  label: is null पर फ़िल्टर
- at: 335
  label: या ज़ीरो count पर फ़िल्टर
- at: 364
  label: helper कॉलम हटाएँ
- at: 414
  label: डैशबोर्ड पर रखें
- at: 444
  label: दूसरी लिस्ट से तुलना करें
questions:
- q: SAQL में anti join क्या करता है?
  a: वह पहली stream की वे रो लौटाता है जिनका दूसरी में कोई मैच नहीं। semi join उल्टा है और सिर्फ़ मैच वाली रो लौटाता है।
- q: खाली account name का फ़िल्टर foreach से पहले क्यों नहीं आ सकता?
  a: null दो stream के मिलने और project होने के बाद ही आता है। उससे पहले फ़िल्टर करने को ऐसा कॉलम नहीं है।
- q: SAQL में खाली वैल्यू कैसे जाँचते हैं?
  a: is null और is not null से। == वाली तुलना नहीं चलती, क्योंकि null की तुलना नहीं हो सकती।
snippets:
- title: वीडियो वाला तरीका
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = filter q by 'Opp_Account' is null;
    q = foreach q generate 'Name' as 'Name', 'count' as 'count';
- title: 'आज का छोटा तरीका: anti join'
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = join acc by ('Id') anti, opp by ('AccountId');
    q = foreach q generate 'Id' as 'Id', 'Name' as 'Name';
    q = limit q 2000;
links:
- title: 'SAQL guide: semi और anti join'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-join-semi-anti.html
---
मिली लिस्ट में हर बिना opportunity वाले account के लिए null है। दो लाइन काम पूरा करती हैं।

1. तैयार रो को `is null` से **filter** करें। सिर्फ़ बिना मैच वाले account रहते हैं।
2. helper कॉलम के बिना **दोबारा project** करें। वह जाँच के लिए चाहिए था, पर अब हर रो में खाली है।

आप opportunity गिनकर वे रो भी रख सकते हैं जहाँ गिनती ज़ीरो है। जो वर्ज़न पढ़ने में आसान लगे वह चुनें।

फिर जवाब जाँचें। उसके बगल में opportunity वाले account का दूसरा चार्ट रखें। कोई नाम दोनों में नहीं होना चाहिए। इसमें एक मिनट लगता है, और यह गलत फ़ील्ड नाम पकड़ता है, जो वरना हर account को लिस्ट में डाल देता।

SAQL में अब छोटा तरीका है जो वीडियो में नहीं: `anti` के साथ `join`। वह पहली stream की वे रो लौटाता है जिनका दूसरी में कोई साथी नहीं। इसे record ID पर लगाएँ, क्योंकि दो account का नाम एक हो सकता है।
