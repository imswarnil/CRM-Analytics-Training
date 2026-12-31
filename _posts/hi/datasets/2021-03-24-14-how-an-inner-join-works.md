---
title: रेसिपी में inner join और duplicate रो
nav: Inner join के duplicate
description: एक account पर दो opportunity और दो case चार रो बन जाते हैं। एक छोटा उदाहरण देखें कि inner join रिकॉर्ड कैसे दोहराता है।
lang: hi
section: datasets
number: 14
slug: how-an-inner-join-works
icon: circle-dot
permalink: "/hi/datasets/how-an-inner-join-works/"
video: y75FIZalPHU
start: 868.4
end: 1202.5
moments:
- at: 868
  label: तीन छोटी सैंपल टेबल
- at: 934
  label: Accounts और cases
- at: 1006
  label: opportunity और cases का inner join
- at: 1061
  label: दो गुणा दो यानी चार
- at: 1131
  label: unique रो खो गई
questions:
- q: inner join क्या लौटाता है?
  a: सिर्फ़ वे रो जिनकी key दोनों तरफ़ है, हर मिलती जोड़ी की एक नतीजा रो के साथ। किसी तरफ़ बिना मैच वाली रो हट जाती हैं।
- q: एक account की 3 opportunity और 4 case हैं। AccountId पर inner join उसके लिए कितनी रो देगा?
  a: बारह, क्योंकि हर opportunity हर case से जुड़ती है। फिर हर opportunity का amount जोड़ में चार बार गिना जाता है।
---
छोटी टेबल से join समझना आसान है। चार opportunity लें: दो account 1 पर, एक account 2 पर और एक बिना account की। तीन case लें: दो account 1 पर और एक account 3 पर।

अब account पर opportunity और cases का inner join करें। सिर्फ़ account 1 दोनों तरफ़ है, इसलिए सिर्फ़ उसके रिकॉर्ड बचते हैं। पर नतीजे में दो नहीं, चार रो हैं:

- opportunity 1, case 1 के साथ
- opportunity 1, case 2 के साथ
- opportunity 2, case 1 के साथ
- opportunity 2, case 2 के साथ

हर opportunity दो बार आती है और हर case भी। amount जोड़ें और असली वैल्यू का दोगुना मिलता है। रो गिनें और न opportunity की संख्या मिलती है, न case की।

join ने वही किया जो उसे करना था। वह हर मिलती जोड़ी की एक रो बनाता है, और account किसी तरफ़ unique नहीं है।

join से पहले पूछें कि क्या key दोनों तरफ़ दोहराती है। अगर हाँ, तो गुणा हुई रो की उम्मीद रखें।
