---
title: CRM Analytics में डेटा लोड करने के तरीके
nav: डेटा लोड के तरीके
description: डेटा सिंक, trended Salesforce रिपोर्ट, CSV अपलोड, ETL टूल और output connection की तुलना करें, और देखें कि किस डेटा के लिए कौन सा रास्ता ठीक है।
lang: hi
section: datasets
number: 2
slug: ways-to-load-data
icon: waypoints
permalink: "/hi/datasets/ways-to-load-data/"
video: "-0mp2mUjyVI"
start: 114.4
end: 397.6
moments:
- at: 114
  label: डेटा की पूरी तस्वीर
- at: 164
  label: Salesforce रिपोर्ट को trend करें
- at: 239
  label: staging area के रूप में डेटा सिंक
- at: 278
  label: Dataset builder और रेसिपी
- at: 307
  label: ETL टूल और API
- at: 338
  label: डेटा वापस बाहर भेजें
questions:
- q: incremental sync का क्या फ़ायदा है?
  a: वह सिर्फ़ पिछले सिंक के बाद बदले रिकॉर्ड लाता है, इसलिए जॉब जल्दी खत्म होते हैं और पूरे reload से ज़्यादा बार चल सकते हैं।
- q: यूज़र रेसिपी बनाए बिना Salesforce रिपोर्ट की हिस्ट्री कैसे रख सकता है?
  a: Analytics में रिपोर्ट को trend करने के विकल्प से। वह रिपोर्ट को शेड्यूल पर चलाता है और हर नतीजा डेटासेट में जोड़ता है। आसान है पर डेटा पर कंट्रोल कम देता है।
- q: क्या CRM Analytics दूसरे सिस्टम को डेटा भेज सकता है?
  a: हाँ। रेसिपी अपना नतीजा सिर्फ़ डेटासेट में ही नहीं, Snowflake या Amazon S3 जैसे output connection में भी लिख सकती है।
links:
- title: 'Trailhead: बाहरी डेटा को CRM Analytics में लाएँ'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_external_data
---
डेटा कई रास्तों से डेटासेट तक पहुँच सकता है:

- **डेटा सिंक** Salesforce ऑब्जेक्ट, या दूसरे cloud की टेबल, staging area में कॉपी करता है। हर ऑब्जेक्ट वहाँ अलग रहता है। फिर रेसिपी या डेटाफ़्लो उन्हें डेटासेट में जोड़ता है।
- **रिपोर्ट trend करना** मौजूदा Salesforce रिपोर्ट को रोज़, हफ़्ते या महीने चलाता है और हर नतीजा रखता है। उसे अपनी परमिशन चाहिए।
- **CSV अपलोड** हाथ से, एक बार का लोड है।
- **ETL टूल और API** आपके कहीं और सँभाले सिस्टम से डेटा सीधे डेटासेट में डालते हैं।

यह उल्टी दिशा में भी चलता है। output connection से आप तैयार डेटा Snowflake या Amazon S3 जैसी जगहों पर भेज सकते हैं।

सिंक वह रास्ता है जो आप सबसे ज़्यादा इस्तेमाल करेंगे। वह बार-बार चल सकता है, और incremental sync सिर्फ़ बदला हुआ लाता है। अगर आप पहले से रिपोर्ट में काम करते हैं, तो trended रिपोर्ट सुविधाजनक हैं, पर कंट्रोल कम देती हैं।

क्रम याद रखें: पहले सिंक, फिर रेसिपी या डेटाफ़्लो। अगर सिंक पूरा होने से पहले रेसिपी चले, तो आपका नया डेटासेट पुराने रिकॉर्ड से बनता है।
