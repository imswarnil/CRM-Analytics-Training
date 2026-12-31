---
title: 'रेसिपी में case statement: खाली तारीख़ के साथ date difference'
nav: Case statement फ़ॉर्मूला
description: datediff को कस्टम फ़ॉर्मूले में लिखें, case statement जोड़ें ताकि बिना close date वाले रिकॉर्ड आज तक गिने जाएँ, और आउटपुट टाइप व default सेट करें।
lang: hi
section: recipes
number: 7
slug: how-to-write-a-case-statement-in-a-recipe
icon: split
permalink: "/hi/recipes/how-to-write-a-case-statement-in-a-recipe/"
video: RwAjt3m4uBU
start: 1241.6
end: 1427.8
moments:
- at: 1241
  label: datediff को फ़ॉर्मूले में लिखें
- at: 1274
  label: खाली close date के लिए case
- at: 1341
  label: else वाली शाखा
- at: 1371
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
---
कस्टम फ़ॉर्मूला आपको वे शर्तें जोड़ने देता है जो Date Difference विकल्प में नहीं हैं।

`datediff` पहले अंत की तारीख़ और दूसरे में शुरू की तारीख़ लेता है। `now()` आज है। `case` statement चुनता है कि अंत की कौन सी तारीख़ लेनी है:

1. किसी transformation में **Custom Formula** खोलें।
2. लिखें `case when` close date null हो, तो created date से `now()` तक के दिन।
3. `else` में created date से close date तक के दिन लें।
4. आउटपुट टाइप नंबर रखें। दशमलव नहीं चाहिए।
5. फ़ील्ड को नाम दें और Apply पर क्लिक करें।

**Default वैल्यू।** गायब वैल्यू दिखती रहें, तो इसे खाली छोड़ें। ज़ीरो ऐसा लगता है जैसे डील पहले दिन बंद हुई।

**क्या गड़बड़ होती है।** standard opportunity पर close date कभी खाली नहीं होती, क्योंकि उसमें अनुमानित तारीख़ होती है। इसकी जगह snippet की तरह closed flag जाँचें।
