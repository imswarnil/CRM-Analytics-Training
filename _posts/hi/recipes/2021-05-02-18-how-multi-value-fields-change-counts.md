---
title: रेसिपी में multi-value फ़ील्ड गिनती कैसे बदलते हैं
nav: Multi-value फ़ील्ड
description: multi-select picklist एक लंबा टेक्स्ट या अलग वैल्यू गिनी जा सकती है। देखें नंबर कैसे अलग होते हैं और सिंक Salesforce picklist को अतिरिक्त सेटिंग क्यों नहीं चाहिए।
lang: hi
section: recipes
number: 18
slug: how-multi-value-fields-change-counts
icon: list-checks
permalink: "/hi/recipes/how-multi-value-fields-change-counts/"
video: r3jIhCy0wcw
start: 446.5
end: 556.6
moments:
- at: 446
  label: multi-value के दो इस्तेमाल
- at: 471
  label: रंग वाले तीन रिकॉर्ड
- at: 498
  label: अलग वैल्यू के रूप में गिनती
- at: 511
  label: एक टेक्स्ट के रूप में गिनती
- at: 535
  label: डेटा सिंक पहचान लेता है
questions:
- q: तीन रिकॉर्ड में Black, Black;White और Black;White;Red हैं। multi-value फ़ील्ड में रंग के हिसाब से गिनती क्या दिखाएगी?
  a: Black 3, White 2 और Red 1। जोड़ छह है जबकि रिकॉर्ड तीन हैं, क्योंकि हर रिकॉर्ड अपनी हर वैल्यू के लिए एक बार गिना जाता है।
- q: क्या रेसिपी फ़ॉर्मूले में multi-value फ़ील्ड इस्तेमाल कर सकते हैं?
  a: सिर्फ़ multi-value फ़ंक्शन के साथ, जैसे वैल्यू गिनने को size या टेक्स्ट बनाने को array_join। ज़्यादातर दूसरे transformation ये फ़ील्ड support नहीं करते।
---
रेसिपी में "multi-value" के दो अलग मतलब हैं।

पहला ऐसा **फ़ील्ड** जिसमें कई वैल्यू हों, जैसे multi-select picklist। दूसरा ऐसा **लुकअप** जो कई मैच लौटाए। यह हिस्सा फ़ील्ड के बारे में है।

तीन प्रोडक्ट लें: एक black, एक black और white, एक black, white और red।

- multi-value फ़ील्ड के रूप में पढ़ें, तो black तीन बार, white दो बार और red एक बार आता है। CRM Analytics जानता है कि ये अलग रंग हैं।
- सादे टेक्स्ट के रूप में पढ़ें, तो एक-एक रिकॉर्ड वाले तीन ग्रुप मिलते हैं, क्योंकि हर combination अपनी वैल्यू है।

पहला नतीजा जवाब देता है "कितने प्रोडक्ट black में आते हैं?"। दूसरा लगभग कभी मदद नहीं करता।

सिंक किए Salesforce ऑब्जेक्ट की multi-select picklist में सिंक को टाइप पहचानना चाहिए, और आपको कुछ सेट नहीं करना। डेटाफ़्लो में इसे digest नोड पर सेट कर सकते हैं।

यूज़र को बताएँ कि ऐसे चार्ट के बार का जोड़ रिकॉर्ड की संख्या से ज़्यादा होता है। यह सही है, पर पहले गलत लगता है।
