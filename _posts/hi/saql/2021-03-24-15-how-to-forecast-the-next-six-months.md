---
title: SAQL timeseries से अगले छह महीने का forecast
description: मेज़र को उसकी हिस्ट्री से forecast करें। जानें length, seasonality और prediction interval का मतलब, और तारीख़ों के गैप क्यों समस्या हैं।
lang: hi
section: saql
number: 15
slug: how-to-forecast-the-next-six-months
nav: Forecast
icon: chart-spline
permalink: "/hi/saql/how-to-forecast-the-next-six-months/"
video: i0cy9wol9Oo
start: 1093.1
end: 1318.2
moments:
- at: 1093
  label: कंपेयर टेबल या SAQL में forecast
- at: 1150
  label: फ़ंक्शन क्या करता है
- at: 1178
  label: 'length: कितना आगे'
- at: 1192
  label: 'seasonality: दोहराने वाला pattern'
- at: 1230
  label: Prediction interval
- at: 1267
  label: कुछ हिस्ट्री छिपाएँ
questions:
- q: महीने वाले डेटा के लिए seasonality=12 का क्या मतलब है?
  a: pattern हर बारह महीने दोहराता है, यानी सालाना cycle। तिमाही के साथ 4 लेंगे। ज़ीरो का मतलब कोई seasonality नहीं।
- q: 95 का prediction interval क्या देता है?
  a: दो अतिरिक्त कॉलम, forecast के आस-पास ऊपरी और निचली सीमा। चौड़ी पट्टी बताती है कि forecast अनिश्चित है।
- q: seasonal forecast को कितनी हिस्ट्री चाहिए?
  a: कम से कम दो पूरे cycle। सालाना pattern वाले महीने के डेटा के लिए 24 महीने।
snippets:
- title: 95% पट्टी के साथ छह महीने आगे
  lang: saql
  code: |
    q = load "coffee_store";
    q = group q by ('Date_Year', 'Date_Month');
    q = foreach q generate 'Date_Year', 'Date_Month', sum('Sales') as 'sum_Sales';
    q = fill q by (dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = timeseries q generate 'sum_Sales' as 'f_Sales' with (length=6, predictionInterval=95, dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = foreach q generate 'Date_Year' + "~~~" + 'Date_Month' as 'Date_Year~~~Date_Month', coalesce('sum_Sales', 'f_Sales') as 'Sales', 'f_Sales_low_95' as 'Low', 'f_Sales_high_95' as 'High';
links:
- title: 'SAQL guide: timeseries'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
`timeseries` मेज़र की पिछली वैल्यू पढ़कर लाइन आगे बढ़ाता है। इसे कंपेयर टेबल में सेट कर सकते हैं, इसलिए हाथ से लिखने की ज़रूरत कम पड़ती है। सेटिंग जानना फिर भी मदद करता है।

- **length**: कितनी अवधि forecast करनी है। महीने के डेटा में 6 का मतलब छह महीने।
- **seasonality**: pattern दोहराने में कितनी अवधि लगती है। सालाना pattern वाले महीने के डेटा में 12 है। pattern न हो तो 0 लें, या छोड़ दें और फ़ंक्शन को चुनने दें।
- **predictionInterval**: 80 या 95। यह ऊपरी और निचली सीमा जोड़ता है।

तारीख़ों में गैप नहीं होना चाहिए। कोई महीना गायब हो, तो पहले `fill` से जोड़ें।

मौजूदा महीना पूरा न हुआ हो, तो `ignoreLast` को true करें। वरना आधा महीना अचानक गिरावट लगता है।

फ़ंक्शन पूरी हिस्ट्री इस्तेमाल करता है। सिर्फ़ हाल के महीने दिखाने हों, तो forecast के बाद फ़िल्टर करें, पहले नहीं।

पूरे forecast के लिए CRM Analytics Growth या Plus license चाहिए। उसके बिना एक ही अवधि मिलती है।
