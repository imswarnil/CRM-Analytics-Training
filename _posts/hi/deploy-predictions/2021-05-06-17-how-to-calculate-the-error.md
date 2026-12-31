---
title: Compare Tables से प्रेडिक्शन की गलती निकालें
nav: गलती का चार्ट
description: Compare Tables में असली वैल्यू से प्रेडिक्शन घटाएँ और गलती plot करें। cone आकार सामान्य है, पर चौड़े बादल को पास से देखना चाहिए।
lang: hi
section: deploy-predictions
number: 17
slug: how-to-calculate-the-error
icon: calculator
permalink: "/hi/deploy-predictions/how-to-calculate-the-error/"
video: rrJG90wzjqw
start: 841.1
end: 962.0
moments:
- at: 841
  label: Compare Tables खोलें
- at: 854
  label: 'फ़ॉर्मूला जोड़ें: A minus B'
- at: 884
  label: प्रेडिक्शन कॉलम छिपाएँ
- at: 896
  label: ज़ीरो लाइन पढ़ें
- at: 922
  label: cone ठीक क्यों है
- at: 952
  label: बड़ी quantity पर काम चाहिए
questions:
- q: residual क्या है?
  a: असली वैल्यू घटा predicted वैल्यू। positive residual का मतलब है कि मॉडल ने कम अंदाज़ा लगाया, negative का कि ज़्यादा।
- q: एक शहर के लगभग सारे residual positive हैं। इससे क्या पता चलता है?
  a: मॉडल उस शहर के लिए हर बार कम अंदाज़ा लगाता है, यानी उसके बारे में कुछ चूक रहा है। गायब कॉलम देखें, या अलग मॉडल सोचें।
snippets:
- title: SAQL में हर रिकॉर्ड की गलती
  lang: saql
  code: |
    q = load "DailySales_Scored";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name',
        avg('Daily_Quantity') as 'Actual',
        avg('Daily_Quantity') - avg('Predicted_Quantity') as 'Error';
    q = order q by 'Error' desc;
    q = limit q 2000;
---
पहला scatter plot दो नंबर की तुलना करता है। एक नंबर, गलती, को परखना आसान है।

1. लेंस में **Compare Tables** खोलें।
2. प्लस साइन दबाएँ और फ़ॉर्मूला कॉलम जोड़ें।
3. A minus B लिखें, जहाँ A असली average है और B predicted। उसे Error कहें।
4. predicted कॉलम छिपाएँ, क्योंकि चार्ट को उसकी ज़रूरत नहीं।
5. scatter plot पर वापस जाएँ।

अब ज़ीरो पर सपाट लाइन perfect प्रेडिक्शन है। उसके ऊपर के डॉट predicted से ज़्यादा बिके, नीचे के कम।

cone की उम्मीद रखें: बाईं तरफ़ पतला, दाईं तरफ़ चौड़ा। 200 की बिक्री पर 20 की गलती 10% है। 400 की बिक्री पर वही 10% 40 है। इसलिए बड़ी बिक्री में पीस के हिसाब से बड़ी गलती हो सकती है।

दिक्कत तब है जब बादल उससे बहुत तेज़ खुलता है। उदाहरण में यह बड़ी quantity के साथ होता है, इसलिए यूज़र के भरोसा करने से पहले मॉडल को एक और दौर चाहिए।
