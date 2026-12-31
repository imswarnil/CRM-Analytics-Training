---
title: Multi-value lookup का नतीजा कैसे जाँचें
nav: नतीजा जाँचें
description: 'नया डेटासेट लेंस में खोलें: हर account की एक रो, case गिनती का जोड़ और case नंबर से फ़िल्टर। multi-value फ़ील्ड से ग्रुप न करें।'
lang: hi
section: recipes
number: 20
slug: how-to-check-a-multi-value-lookup
icon: scan-search
permalink: "/hi/recipes/how-to-check-a-multi-value-lookup/"
video: r3jIhCy0wcw
start: 799.2
end: 1017.3
moments:
- at: 799
  label: join, lookup और multi-value की तुलना
- at: 838
  label: टेक्स्ट की लिस्ट बनती है, नंबर जुड़ते हैं
- at: 865
  label: हर account की एक रो
- at: 892
  label: counter जोड़ें
- at: 917
  label: case नंबर से ग्रुप सिर्फ़ टेस्ट के लिए
- at: 966
  label: डैशबोर्ड पर अच्छे और खराब इस्तेमाल
questions:
- q: कैसे साबित करेंगे कि multi-value lookup ने ग्रेन नहीं बदला?
  a: पहले और बाद की रो की गिनती मिलाएँ। फिर account ID से ग्रुप करें और जाँचें कि हर account की अब भी एक रो है।
- q: 'डैशबोर्ड पर multi-value फ़ील्ड के साथ क्या करें: ग्रुप या फ़िल्टर?'
  a: फ़िल्टर। एक case नंबर चुनने से उसका account जल्दी मिलता है। live डैशबोर्ड पर फ़ील्ड से ग्रुप करना धीमा है।
---
डेटासेट को लेंस में खोलें और तीन जाँच करें।

1. **रो।** उन्हें गिनें। संख्या accounts की संख्या के बराबर होनी चाहिए, यहाँ 1,001। ज़्यादा रो का मतलब है कि join ने कुछ दोहराया।
2. **Counter।** case counter को account से जोड़ें। जिस account की अब भी एक रो है, उसके पाँच case दिखते हैं।
3. **लिस्ट।** टेस्ट के तौर पर एक बार case नंबर से ग्रुप करें। account के पाँचों नंबर दिखते हैं।

lookup ने क्या किया, यह फ़ील्ड के टाइप पर निर्भर है। नंबर जुड़ गए। टेक्स्ट वैल्यू की लिस्ट बन गया। तारीख़ें इससे बाहर रखें।

असली डैशबोर्ड पर सस्ते हिस्से इस्तेमाल करें: accounts गिनें, counter जोड़ें, या एक case नंबर से फ़िल्टर करके उसका account ढूँढें। चार्ट को लिस्ट से ग्रुप न करें। वह धीमा है, और हर account अपने हर case के नीचे दिखता है।

आम इस्तेमाल team फ़ील्ड है, जहाँ कई लोग एक रिकॉर्ड पर काम करते हैं।
