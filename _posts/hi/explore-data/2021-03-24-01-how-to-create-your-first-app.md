---
title: Analytics टैब जोड़ें और पहला ऐप बनाएँ
nav: Analytics टैब और ऐप
description: Analytics टैब को Salesforce ऐप में लगाएँ ताकि यूज़र उसे ढूँढ सकें, फिर अपना काम रखने और एक्सेस कंट्रोल करने के लिए खाली ऐप बनाएँ।
lang: hi
section: explore-data
number: 1
slug: how-to-create-your-first-app
icon: panel-top
permalink: "/hi/explore-data/how-to-create-your-first-app/"
video: G3NLtd5A1VM
start: 15.9
end: 171.8
moments:
- at: 15
  label: Sales में टैब नहीं है
- at: 55
  label: उसे navigation bar में जोड़ें
- at: 85
  label: खाली ऐप बनाएँ
- at: 131
  label: ऐप शेयर करें
questions:
- q: यूज़र कहते हैं कि उन्हें Salesforce में CRM Analytics नहीं मिलता। क्या जाँचेंगे?
  a: पहले उनका लाइसेंस और परमिशन सेट जाँचें। फिर उनके Lightning ऐप में Analytics टैब जोड़ें, या उन्हें App Launcher में Analytics Studio दिखाएँ।
- q: जब आप ऐप को किसी रोल के साथ शेयर करते हैं तो क्या होता है?
  a: उस रोल के लोग ऐप के डैशबोर्ड, लेंस और डेटासेट आपके दिए एक्सेस लेवल से खोल सकते हैं। डेटासेट की रो-लेवल सिक्योरिटी फिर भी तय करती है कि उन्हें कौन सी रो दिखें।
links:
- title: 'Trailhead: CRM Analytics ऐप बनाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_apps_basics/wave_apps_creating_wave_apps
---
ज़्यादातर यूज़र एनालिटिक्स के लिए App Launcher में सर्च नहीं करेंगे। उसे वहाँ रखें जहाँ वे पहले से काम करते हैं:

1. उनका Salesforce ऐप खोलें, जैसे Sales।
2. navigation bar के आख़िर में पेंसिल चुनें।
3. **Analytics** जोड़ें, उसे लिस्ट में ऊपर खींचें और सेव करें।

इससे आपका अपना navigation bar बदलता है। सबको यह टैब देने के लिए एडमिन इसे App Manager में ऐप में जोड़ता है।

अब अपने काम की जगह बनाएँ। Analytics Studio में **Create**, फिर **App**, फिर खाली ऐप चुनें और उसे नाम दें। वह खाली शुरू होता है। बाद में उसमें डेटासेट, लेंस और डैशबोर्ड रहेंगे।

ऐप सिर्फ़ फ़ोल्डर नहीं है। उसका **Share** बटन तय करता है कि अंदर कौन आए: अकेले यूज़र, ग्रुप या Salesforce के रोल। बिना एक्सेस वाले को एरर नहीं मिलता। ऐप बस उसकी लिस्ट में होता ही नहीं, इसीलिए "मुझे डैशबोर्ड नहीं दिखता" का मतलब अक्सर होता है "ऐप मेरे साथ शेयर नहीं हुआ"।

ऐप की योजना उन्हें इस्तेमाल करने वाले लोगों के हिसाब से बनाएँ, डेटासेट के हिसाब से नहीं।
