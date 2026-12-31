---
title: रेसिपी में opportunity की उम्र कैसे निकालें
nav: opportunity की उम्र
description: Date Difference बटन या datediff से दो तारीख़ों के बीच के दिन गिनें, और case statement से खुली डील को आज तक नापें।
lang: hi
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/hi/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1120
end: 1428
moments:
- at: 1120
  label: डील कितने समय खुली रही
- at: 1146
  label: बिना कोड Date Difference
- at: 1197
  label: negative नतीजा ठीक करें
- at: 1246
  label: वही फ़ॉर्मूले के रूप में लिखें
- at: 1287
  label: अब भी खुली डील के लिए case
- at: 1364
  label: आउटपुट टाइप और default वैल्यू
questions:
- q: रेसिपी में datediff को तारीख़ें किस क्रम में देते हैं?
  a: पहले अंत वाली तारीख़, फिर शुरू वाली। उलटें तो negative नंबर मिलते हैं।
- q: खुली opportunity ढूँढने के लिए खाली close date जाँचना काफ़ी क्यों नहीं?
  a: Salesforce हर opportunity पर close date ज़रूरी रखता है, इसलिए खुली डील में अनुमानित तारीख़ होती है। डील खत्म हुई या नहीं, यह जानने को IsClosed लें।
snippets:
- title: दिनों में उम्र, खुली डील आज तक गिनी जाती हैं
  lang: text
  code: |
    case
      when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
      else datediff(now(), CreatedDate)
    end
links:
- title: 'Salesforce Blogger: रेसिपी में तारीख़ों को समझें'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
उम्र यानी created date से close date तक के दिन।

**बिना कोड।** created date चुनें, formula मेन्यू खोलें और **Date Difference** चुनें। अंत के रूप में close date चुनें। नतीजा negative हो, तो आपने गलत तारीख़ से शुरू किया।

**फ़ॉर्मूले से।** `datediff` पहले अंत की तारीख़ और दूसरे में शुरू की तारीख़ लेता है। जब नियम में शर्तें हों, तो यही वर्ज़न चाहिए।

खुली डील को एक चाहिए: आज तक गिनें, और close date सिर्फ़ खत्म डील के लिए लें। `case` statement यह करता है। वीडियो जाँचता है कि close date खाली है या नहीं। standard opportunity पर वह कभी खाली नहीं होती, क्योंकि Salesforce उसमें अनुमानित तारीख़ भरता है। snippet की तरह closed flag जाँचें।

आउटपुट को बिना दशमलव का नंबर रखें। गायब तारीख़ें दिखती रहें, तो default वैल्यू खाली छोड़ें। ज़ीरो ऐसा लगता है जैसे डील पहले दिन बंद हुई।

यह रेसिपी में करें, और हर डैशबोर्ड वही उम्र दिखाता है।
