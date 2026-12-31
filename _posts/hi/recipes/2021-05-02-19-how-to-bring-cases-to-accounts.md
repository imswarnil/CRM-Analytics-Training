---
title: case नंबर और गिनती account पर कैसे लाएँ
nav: account पर cases
description: हर case में 1 का counter जोड़ें, फिर Lookup Multiple Values लगाएँ। हर account एक रो रखता है और उसके case की लिस्ट व कुल गिनती पाता है।
lang: hi
section: recipes
number: 19
slug: how-to-bring-cases-to-accounts
icon: list-tree
permalink: "/hi/recipes/how-to-bring-cases-to-accounts/"
video: r3jIhCy0wcw
start: 556.4
end: 803.6
moments:
- at: 556
  label: account लेवल पर cases
- at: 586
  label: join से account क्यों दोहराते हैं
- at: 640
  label: हर case में counter जोड़ें
- at: 682
  label: cases को accounts से जोड़ें
- at: 711
  label: Lookup Multiple Values चुनें
- at: 725
  label: बेज़रूरत फ़ील्ड हटाएँ
questions:
- q: रेसिपी में multi-value lookup कहाँ सेट करते हैं?
  a: Join नोड में। टाइप Lookup चुनें और फिर Lookup Multiple Values चुनें।
- q: आपको सिर्फ़ हर account के case की संख्या चाहिए। क्या multi-value lookup सबसे अच्छा तरीका है?
  a: नहीं। case को account से aggregate करें और गिनती लुकअप करें, जो हल्का है। multiple values तब लें जब लिस्ट भी चाहिए, जैसे case नंबर से account फ़िल्टर करने को।
snippets:
- title: 'Case Counter (आउटपुट टाइप: number)'
  lang: text
  code: '1

    '
---
आपको हर account की एक रो चाहिए, और उस रो पर उसके cases। join दो case वाले account की दो रो देता है। single lookup एक रो रखता है पर एक case लाता है। multiple values वाला lookup रो रखता है और दोनों लाता है।

1. accounts और cases लोड करें।
2. cases पर एक फ़ॉर्मूला जोड़ें जो हर रो के लिए 1 लौटाए। नाम "Case Counter" रखें। यह एक अंक वाला नंबर है।
3. case का हर बेज़रूरत फ़ील्ड हटाएँ। account ID, case number और counter रखें।
4. accounts को left में रखकर cases को accounts से join करें। **Lookup** चुनें और account ID पर मिलाएँ।
5. **Lookup Multiple Values** चुनें और prefix "Cases" रखें।
6. output नोड जोड़ें, फिर सेव करके चलाएँ।

counter इसलिए है क्योंकि यह lookup नंबरों को जोड़ता है। 1 वाले पाँच case 5 देते हैं।

स्टेप 3 लोग छोड़ देते हैं। यह lookup भारी है, और हर अतिरिक्त फ़ील्ड इसे धीमा करता है।
