---
title: 'Strong predictor और duplicate alert: क्या करें'
nav: Predictor और duplicate
description: 'दो alert पर फ़ैसला चाहिए: आउटकम को बहुत अच्छा predict करता कॉलम, और एक ही बात कहते दो कॉलम। हर एक को कैसे जाँचें और क्या करें।'
lang: hi
section: stories
number: 12
slug: what-to-do-with-duplicate-alerts
icon: copy
permalink: "/hi/stories/what-to-do-with-duplicate-alerts/"
video: N1Z7GYS16Ug
start: 492.3
end: 716.6
moments:
- at: 492
  label: बहुत ज़्यादा जानने वाला कॉलम
- at: 512
  label: 'उदाहरण: churn reason'
- at: 525
  label: city का 35% समस्या नहीं
- at: 582
  label: sensitive कॉलम मार्क करें
- at: 609
  label: Promotion और discount साथ चलते हैं
- at: 689
  label: एक रखें या दोनों?
questions:
- q: strong predictor alert एक कॉलम के लिए 99% दिखाता है। आपको क्या शक होगा?
  a: data leakage। कॉलम शायद नतीजा पता होने के बाद भरा जाता है, या उससे कैलकुलेट होता है, इसलिए जब असली प्रेडिक्शन चाहिए तब वह खाली होगा।
- q: बिज़नेस डेटा में दो कॉलम duplicate कैसे बनते हैं?
  a: अक्सर किसी नियम से, जैसे हर coupon पर 10% discount। वह कोड और उसका नाम, या दूसरे कॉलम से कैलकुलेट वैल्यू भी हो सकता है।
---
**Strongest predictor।** यह alert कहता है कि एक कॉलम अकेला नतीजे के बारे में बहुत कुछ बताता है। churn reason वाला churn मॉडल सोचें। वजह सिर्फ़ जा चुके ग्राहकों में होती है, इसलिए कॉलम जवाब बता देता है और उसे जाना चाहिए।

यहाँ alert city के बारे में है, 35% के साथ। city बिक्री से पहले पता है, और 35% पक्केपन के करीब नहीं। इसलिए कोई leak नहीं। चाहें तो टेस्ट के तौर पर हटाएँ, और दोनों वर्ज़न मिलाएँ।

**Duplicates।** यह alert कहता है कि promotion और discount एक जैसा बर्ताव करते हैं। शायद हर coupon 10% off के साथ आता है। तब मॉडल नहीं बता सकता कि दोनों में से कौन फ़र्क डालता है।

बिज़नेस से पूछें कि कोई नियम है या नहीं:

- **हाँ, हमेशा वही जोड़ी।** एक कॉलम रखें।
- **नहीं, बस ऐसा हुआ।** दोनों रखें, और मॉडल क्वालिटी साथ और बिना मिलाएँ।

alert एक सवाल है, आदेश नहीं। टूल साथ चलते नंबर देखता है, पर वह क्यों नहीं जानता।
