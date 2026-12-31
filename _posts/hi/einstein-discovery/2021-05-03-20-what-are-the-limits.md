---
title: Einstein Discovery की limits और deploy के बाद क्या करें
nav: Limits और अगले कदम
description: प्लान से पहले रो और कॉलम की limits जानें, मौजूदा संख्या Salesforce Help में देखें, और deploy के बाद हर मॉडल पर नज़र रखें।
lang: hi
section: einstein-discovery
number: 20
slug: what-are-the-limits
icon: ruler
permalink: "/hi/einstein-discovery/what-are-the-limits/"
video: ihmdSFf7-6Y
start: 1247.8
end: 1381.4
moments:
- at: 1247
  label: Deploy और version history
- at: 1265
  label: जाने-पहचाने डेटा पर प्रैक्टिस करें
- at: 1278
  label: free ऑर्ग की limits
- at: 1296
  label: limits कहाँ मिलेंगी
- at: 1327
  label: प्रेडिक्शन पर limits
- at: 1352
  label: deploy की चीज़ पर नज़र रखें
questions:
- q: Einstein Discovery मॉडल को कितनी रो और कॉलम चाहिए?
  a: 'पता आउटकम वाली कम से कम 400 रो और 3 कॉलम: आउटकम और दो इनपुट। अधिकतम 2 करोड़ रो है।'
- q: जब हज़ारों यूज़र प्रेडिक्शन देखेंगे, तो कौन सी limit मायने रखती है?
  a: आपका ऑर्ग एक अवधि में कितने प्रेडिक्शन चला सकता है। स्कोर होने वाले रिकॉर्ड, वे कितनी बार बदलते हैं, और bulk स्कोरिंग गिनें, फिर अपने license से तुलना करें।
links:
- title: 'Salesforce Help: Einstein Discovery की क्षमता और ज़रूरतें (Capacities and Requirements)'
  url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5
- title: 'Trailhead: मॉडल deploy करें'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
मॉडल पसंद आए, तो उसी स्क्रीन से deploy कर सकते हैं। version history पुराने रन रखती है, इसलिए आप लौट सकते हैं।

असली प्रोजेक्ट प्लान करने से पहले limits देखें। Salesforce Help में "Einstein Discovery Capacities and Requirements" सर्च करें। मॉडल बनाने की मुख्य limits:

- कम से कम 400 रो जहाँ नतीजा पता हो
- ज़्यादा से ज़्यादा 2 करोड़ रो
- कम से कम 3 कॉलम: आउटकम और दो दूसरे

free प्रैक्टिस ऑर्ग paid ऑर्ग से कम देते हैं। वीडियो के आँकड़े याद से और 2021 के हैं, इसलिए मौजूदा पेज देखें।

आप कितने प्रेडिक्शन चला सकते हैं, इस पर भी limits हैं। पूरी कंपनी को स्कोर का वादा करने से पहले रिकॉर्ड की संख्या को इससे गुणा करें कि वे कितनी बार बदलते हैं।

deploy के बाद समय-समय पर Model Manager खोलें। alert और गिरती accuracy देखें।

प्रैक्टिस के लिए किसी ऐसी चीज़ की फ़ाइल लोड करें जो आप अच्छी तरह जानते हैं, काम या शौक से। अजीब इनसाइट आप किसी और के डेटा से कहीं जल्दी पकड़ेंगे।
