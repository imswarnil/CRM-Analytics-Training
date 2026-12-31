---
title: 'Einstein Discovery के शब्द: ग्रेन, binning, leakage और अन्य'
nav: खास शब्द
description: 'मॉडल deploy करने से पहले मिलने वाले शब्द: data prep, ग्रेन, binning, outlier, data leakage, collinearity और coefficient, आसान भाषा में।'
lang: hi
section: deploy-predictions
number: 2
slug: what-the-common-terms-mean
icon: book-open
permalink: "/hi/deploy-predictions/what-the-common-terms-mean/"
video: yS1hQtdjGr4
start: 220.9
end: 460.2
moments:
- at: 220
  label: डेटा में तैयार किए फ़ील्ड
- at: 286
  label: स्टोरी और उसके वेरिएबल
- at: 309
  label: binning और रो का लेवल
- at: 348
  label: डील साइज़ में outlier
- at: 397
  label: जवाब बता देने वाला फ़ील्ड
- at: 440
  label: coefficient क्या होते हैं
questions:
- q: मॉडल deploy करने से पहले कौन सी गलतियाँ खारिज करनी चाहिए?
  a: गलत रो लेवल, नतीजे के बाद भरे जाने वाले फ़ील्ड, extreme वैल्यू, और वे metrics जिन्हें किसी ने नहीं जाँचा। यूज़र के स्कोर देखने से पहले इन सबको ठीक करना सस्ता है।
- q: data leakage क्या है?
  a: किसी फ़ील्ड में जवाब ही होता है, या वह सिर्फ़ इसलिए भरा जाता है क्योंकि नतीजा हो चुका, जैसे churn reason। मॉडल ट्रेनिंग में बहुत अच्छा दिखता है और खुले रिकॉर्ड पर फ़ेल होता है।
---
deploy करने से पहले ये शब्द सीख लें। इनसे यह जाँचने में भी मदद मिलती है कि मॉडल तैयार है।

**Data prep।** आप डेटाफ़्लो या रेसिपी से डेटासेट बनाते हैं: फ़ॉर्मूले, flag और जोड़े गए सोर्स। इसमें समय लगता है, इसलिए पहले से प्लान करें।

**वेरिएबल।** आउटकम वह है जिसे आप बढ़ाना या घटाना चाहते हैं। इनपुट वेरिएबल तारीख़ें, नंबर और टेक्स्ट कैटेगरी होते हैं।

**Binning।** नंबरों को बकेट में ग्रुप किया जाता है। आप बकेट बदल सकते हैं।

**ग्रेन।** एक रो क्या दर्शाती है। churn predict करने के लिए एक रो एक account है। डील के लिए एक रो एक opportunity है।

**Outlier।** असामान्य वैल्यू, जैसे 30 लाख की डील जब ज़्यादातर 10 लाख से काफ़ी कम हों।

**Data leakage।** ऐसा फ़ील्ड जो जवाब बता देता है, जैसे churn reason। उसे हटाएँ।

**Coefficient।** हर वैल्यू का आउटकम पर positive या negative असर।

**K-fold validation।** मॉडल को टेस्ट करने के लिए डेटा को चार हिस्सों में बाँटा जाता है। मॉडल स्वीकार करने से पहले metrics देखें।
