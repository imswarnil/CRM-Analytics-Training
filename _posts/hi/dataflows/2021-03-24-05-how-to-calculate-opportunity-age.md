---
title: डेटाफ़्लो में opportunity की उम्र कैसे निकालें
description: daysBetween से निकालें कि डील कितने दिन खुली रही, आख़िरी रन की तारीख़ जोड़ें, फिर नया नोड जोड़कर डेटाफ़्लो बिना एरर चलाएँ।
lang: hi
section: dataflows
number: 5
slug: how-to-calculate-opportunity-age
nav: दिनों में opportunity की उम्र
icon: calendar-clock
permalink: "/hi/dataflows/how-to-calculate-opportunity-age/"
video: fiVVRLc58Yw
start: 894.1
end: 1112.4
moments:
- at: 894
  label: न्यूमेरिक age फ़ील्ड बनाएँ
- at: 918
  label: daysBetween तारीख़ें कैसे पढ़ता है
- at: 976
  label: precision, scale और default वैल्यू
- at: 1010
  label: रन की तारीख़ जोड़ें
- at: 1058
  label: नया नोड जोड़ें और चलाएँ
questions:
- q: SAQL में खुली opportunity की उम्र कैसे निकालते हैं?
  a: created date और now() के साथ daysBetween लगाएँ। पहले created date को बदलें, जैसे toDate(CreatedDate_sec_epoch)।
- q: न्यूमेरिक फ़ील्ड में precision और scale क्या हैं?
  a: precision कुल अंकों की वह संख्या है जो फ़ील्ड रख सकता है। scale बताता है कि उनमें से कितने दशमलव के बाद आते हैं।
- q: डेटाफ़्लो नए date फ़ील्ड पर फ़ेल होता है। पहले क्या जाँचेंगे?
  a: date फ़ॉर्मेट। वह वैल्यू के लिखे होने के तरीके से मिलना चाहिए, समय वाला हिस्सा हो तो उसके साथ।
snippets:
- title: खुले दिन, खुली और बंद डील के लिए
  lang: saql
  code: |
    case
      when 'StageName' == "Closed Won" || 'StageName' == "Closed Lost"
        then daysBetween(toDate(CreatedDate_sec_epoch), toDate(CloseDate_sec_epoch))
      else daysBetween(toDate(CreatedDate_sec_epoch), now())
    end
links:
- title: 'Salesforce Ben: डेटाफ़्लो transformations का परिचय'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
बंद डील के लिए created date से close date तक गिनें। खुली के लिए created date से आज तक।

`daysBetween` को तारीख़ देने के दो तरीके हैं। `_sec_epoch` पर खत्म होने वाला फ़ील्ड इस्तेमाल करें, जो तारीख़ को नंबर के रूप में रखता है। या टेक्स्ट को खुद बदलें, और तब फ़ॉर्मेट बिल्कुल मिलना चाहिए। created date में समय होता है। close date में नहीं।

टाइप Numeric रखें, scale 0 क्योंकि पूरे दिन चाहिए, और default 0।

तीसरा फ़ील्ड रन का समय रखता है। उसे डैशबोर्ड पर दिखाएँ ताकि पता चले कि डेटा कितना पुराना है। date फ़ील्ड को फ़ॉर्मेट चाहिए, और एडिटर उसे नहीं जाँचता।

अब नोड जोड़ें। register नोड खोलें और उसका source बदलें, या तीर खींचें, पर सावधान रहें क्योंकि delete बटन पास है। हर छोटे बदलाव के बाद डेटाफ़्लो update करें और चलाएँ।
