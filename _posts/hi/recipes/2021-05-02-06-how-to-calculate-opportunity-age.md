---
title: रेसिपी में opportunity की उम्र कैसे निकालें
nav: opportunity की उम्र
description: रेसिपी के Date Difference विकल्प से बिना कोड दो तारीख़ों के बीच के दिन गिनें, और negative आने वाली उम्र को ठीक करें।
lang: hi
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/hi/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1117.5
end: 1241.8
moments:
- at: 1117
  label: डील कितने समय खुली रही
- at: 1146
  label: बिना कोड Date Difference
- at: 1197
  label: negative नतीजा ठीक करें
questions:
- q: Date Difference दिनों की negative संख्या देता है। गड़बड़ क्या है?
  a: दोनों तारीख़ें उलटे क्रम में हैं। opportunity की उम्र के लिए created date से शुरू करें और close date को अंत की तारीख़ रखें।
- q: फ़ॉर्मूला लिखे बिना दो तारीख़ों के बीच के दिन कैसे गिनेंगे?
  a: किसी date फ़ील्ड पर transformation जोड़ें और Date Difference चुनें। आप दोनों तारीख़ें चुनते हैं, इसलिए syntax जानने की ज़रूरत नहीं।
links:
- title: 'Salesforce Blogger: रेसिपी में तारीख़ों को समझें'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
उम्र यानी created date से close date तक के दिन। यह बताती है कि डील कितने समय खुली रही।

1. रेसिपी में created date चुनें और formula मेन्यू खोलें।
2. **Date Difference** चुनें।
3. अंत की तारीख़ के रूप में close date चुनें।
4. फ़ील्ड को नाम दें, जैसे "Opportunity Age", और Apply पर क्लिक करें।
5. प्रीव्यू में नया कॉलम जाँचें।

**क्या गड़बड़ होती है।** अगर नंबर negative हैं, तो आपने गलत तारीख़ से शुरू किया। transformation को डिलीट करें या एडिट करें, और created date से शुरू करें।

इसके लिए आपको फ़ॉर्मूला syntax जानने की ज़रूरत नहीं। कस्टम फ़ॉर्मूला तभी लगाएँ जब नियम में शर्तें हों, जैसे अब भी खुली डील के लिए आज तक गिनना।

यह रेसिपी में करें, और हर डैशबोर्ड वही उम्र दिखाता है।
