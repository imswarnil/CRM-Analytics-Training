---
title: हर अकाउंट में case की गिनती कैसे जोड़ें
nav: हर अकाउंट के case
description: Look Up Multiple Values से case को अकाउंट से join करें, डेटासेट register करें और नतीजा जाँचें। अकाउंट left में और case right में रहते हैं।
lang: hi
section: multi-value-fields
number: 4
slug: how-to-count-cases-per-account
icon: sigma
permalink: "/hi/multi-value-fields/how-to-count-cases-per-account/"
video: pjW57Q8pi70
start: 463.5
end: 716.2
moments:
- at: 463
  label: अकाउंट left, case right
- at: 505
  label: दोनों key सेट करें
- at: 560
  label: Look Up Multiple Values चुनें
- at: 573
  label: register करें और चलाएँ
- at: 633
  label: इकट्ठा हुए टेक्स्ट से ग्रुप न करें
- at: 675
  label: नंबर जाँचें
questions:
- q: आपने अकाउंट से case पर single-value लुकअप लगाया। case काउंट क्या दिखाएगा?
  a: हर अकाउंट पर ज़्यादा से ज़्यादा 1, क्योंकि सिर्फ़ एक मिलता case लिया जाता है। सबको जोड़ने वाला multi-value ऑपरेशन है।
- q: किसी अकाउंट का कोई case नहीं है। लुकअप के बाद क्या मिलता है, और आप क्या करेंगे?
  a: फ़ील्ड खाली होता है, 0 नहीं। अगर उसे दिखाना या कैलकुलेशन में लेना है, तो बाद के स्टेप में खाली वैल्यू को 0 से बदलें।
snippets:
- title: डेटाफ़्लो नोड के रूप में multi-value लुकअप
  lang: json
  code: |
    "Add_Cases_To_Accounts": {
      "action": "augment",
      "parameters": {
        "operation": "LookupMultiValue",
        "left": "Load_Accounts",
        "left_key": ["Id"],
        "relationship": "Cases",
        "right": "Add_Case_Count",
        "right_key": ["AccountId"],
        "right_select": ["CaseCount"]
      }
    }
---
अब case अपने अकाउंट तक जाते हैं।

1. एक **augment** नोड जोड़ें।
2. **Left** अकाउंट वाला नोड है, key के रूप में `Id`।
3. **Right** वह नोड है जिसने count flag जोड़ा, key के रूप में `AccountId`।
4. relationship का नाम `Cases` रखें।
5. right तरफ़ से सिर्फ़ count फ़ील्ड लें।
6. ऑपरेशन **Look Up Multiple Values** रखें।
7. **register** नोड जोड़ें, डेटासेट को नाम दें, फिर डेटाफ़्लो update करके चलाएँ।

जाँचने के लिए नया डेटासेट एक्सप्लोर करें, account name से ग्रुप करें और case काउंट का जोड़ दिखाएँ। दो-तीन अकाउंट की Salesforce से तुलना करें।

इसे काम कराने वाला स्टेप 6 है। default ऑपरेशन Look Up Single Value के साथ जॉब बिना एरर के पूरा होता है और हर अकाउंट ज़्यादा से ज़्यादा एक case दिखाता है।

रेसिपी में यह आप Lookup टाइप के Join नोड और उसके multiple values वाले विकल्प से करते हैं। left और right का नियम वही रहता है: जिस ऑब्जेक्ट की एक रो चाहिए, वह पहले आता है।
