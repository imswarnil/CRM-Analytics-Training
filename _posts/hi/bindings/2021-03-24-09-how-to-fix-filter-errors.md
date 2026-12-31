---
title: 'बाइंडिंग फ़िल्टर की एरर कैसे ठीक करें: column, row, asObject, asString'
description: compact फ़िल्टर को एक सीधी लिस्ट चाहिए। देखें कि column के साथ asObject क्यों चलता है, row एरर क्यों देता है और asString चुपचाप खाली क्यों रहता है।
lang: hi
section: bindings
number: 9
slug: how-to-fix-filter-errors
nav: column और row की एरर
icon: triangle-alert
permalink: "/hi/bindings/how-to-fix-filter-errors/"
video: cTMxqvR6Txc
start: 615.9
end: 842.2
moments:
- at: 615
  label: asObject वाला column चलता है
- at: 634
  label: फ़िल्टर को क्या चाहिए
- at: 663
  label: asObject वाला row एरर देता है
- at: 707
  label: asString वाले column को कुछ नहीं मिलता
- at: 796
  label: asString वाले row को कुछ नहीं मिलता
questions:
- q: compact क्वेरी में कई चुनी वैल्यू वाले फ़िल्टर के लिए कौन सी बाइंडिंग लगाएँगे?
  a: asObject के साथ column। वह सीधी लिस्ट लौटाता है, जो in ऑपरेटर को चाहिए।
- q: बाइंडिंग कोई एरर नहीं देती, पर चार्ट हमेशा खाली है। क्या गड़बड़ हो सकती है?
  a: शायद लिस्ट asString से टेक्स्ट बन गई। तब फ़िल्टर ब्रैकेट और कोट्स सहित वही टेक्स्ट ढूँढता है और कुछ नहीं पाता।
- q: बाइंडिंग एरर के दो प्रकार कौन से हैं?
  a: validation एरर गलत syntax से आती हैं, जैसे escape न किए कोट्स। execution एरर चलते समय आती हैं, जब कोई कॉलम गायब हो या डेटा का आकार गलत हो।
snippets:
- title: compact फ़िल्टर के लिए सही और गलत
  lang: js
  code: |
    // works: one list
    column(Table_1.selection, ["OpportunityId"]).asObject()

    // error: a list inside a list
    row(Table_1.selection, [], ["OpportunityId"]).asObject()

    // no error, but no rows: the list became text
    column(Table_1.selection, ["OpportunityId"]).asString()
links:
- title: Interaction errors
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
compact क्वेरी का फ़िल्टर वैल्यू की एक लिस्ट लेता है। प्रैक्टिस डैशबोर्ड उस पर चार combinations आज़माता है।

- **column + asObject** चलता है। तीन चुनी रो तीन ID वाली लिस्ट देती हैं।
- **row + asObject** क्लिक करते ही एरर देता है। नतीजा लिस्ट के अंदर लिस्ट है, यानी एक ब्रैकेट ज़्यादा।
- **column + asString** न एरर देता है, न रो। लिस्ट ब्रैकेट और कोट्स सहित टेक्स्ट का एक टुकड़ा बन जाती है, और किसी रिकॉर्ड की वह ID नहीं होती।
- **row + asString** का अंत भी वैसा ही होता है।

चुपचाप वाले केस सबसे ज़्यादा समय खाते हैं, क्योंकि डैशबोर्ड ठीक लगता है। चार्ट खाली हो, तो Show Details खोलें और अंतिम क्वेरी में वैल्यू देखें। अगर कोट्स से पहले backslash दिखें, तो लिस्ट टेक्स्ट बन गई है।

compact फ़िल्टर का नियम छोटा है: वैल्यू के लिए `column`, रूप के लिए `asObject`।
