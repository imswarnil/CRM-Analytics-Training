---
title: रेसिपी में लुकअप से दो डेटासेट कैसे join करें
nav: दो डेटासेट लुकअप करें
description: दो डेटासेट इनपुट नोड में लें, एक को दूसरे पर खींचें और Lookup चुनें। जानें कि left में क्या रखें, कौन सी key मिलाएँ और prefix किसलिए है।
lang: hi
section: recipes
number: 2
slug: how-to-join-two-datasets
icon: combine
permalink: "/hi/recipes/how-to-join-two-datasets/"
video: RwAjt3m4uBU
start: 139.5
end: 341.9
moments:
- at: 139
  label: नई रेसिपी खोलने के दो तरीके
- at: 190
  label: दोनों डेटासेट चुनें
- at: 243
  label: तय करें कि left में कौन हो
- at: 292
  label: key फ़ील्ड मिलाएँ
- at: 304
  label: Prefix और single lookup
questions:
- q: रेसिपी के लुकअप में left में कौन सा इनपुट होना चाहिए?
  a: जिसकी रो रखनी हैं, क्योंकि लुकअप उसमें कॉलम जोड़ता है। कुछ न मिले तब भी left की हर रो रहती है।
- q: join में नाम पर मिलाना जोखिम क्यों है?
  a: नाम दोहराते हैं, बदलते हैं और spelling में अलग होते हैं। record ID unique और स्थिर है, इसलिए दोनों तरफ़ हो तो उसे लें।
links:
- title: 'Trailhead: अपना डेटा तैयार करें'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
एक डेटासेट में owner और account के साथ opportunity हैं, और दूसरे में CSV फ़ाइल के amount। रेसिपी उन्हें एक रो में रख सकती है।

1. Data Manager में नई रेसिपी बनाएँ और दोनों डेटासेट इनपुट डेटा के रूप में जोड़ें। कई के नाम मिलते हों, तो चुनने से पहले तारीख़ देखें।
2. मुख्य डेटासेट left में रखें। यहाँ वह opportunity है।
3. दूसरे इनपुट को पहले पर खींचें और **Join** पर छोड़ें।
4. टाइप **Lookup** रहने दें।
5. हर तरफ़ मिलने वाला फ़ील्ड चुनें।
6. right से आने वाले फ़ील्ड के लिए prefix लिखें, जैसे "External"। Apply पर क्लिक करें।

एक्सरसाइज़ opportunity name पर मिलाती है क्योंकि फ़ाइल में ID नहीं है। असली प्रोजेक्ट में फ़ाइल में record ID माँगें। एक नाम की दो डील को वही external amount मिल जाएगा।

अच्छे डेटासेट नाम यहाँ समय बचाते हैं। "Opportunities v2 final" अगले आदमी को कुछ नहीं बताता।
