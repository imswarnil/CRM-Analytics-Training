---
title: role hierarchy वाला security predicate कैसे लिखें
nav: Role hierarchy
description: मैनेजर को अपने नीचे के सबके रिकॉर्ड दिखाएँ। flatten स्टेप हर owner के ऊपर के सारे रोल देता है, और predicate उनमें आपका रोल ढूँढता है।
lang: hi
section: security
number: 4
slug: how-to-follow-the-role-hierarchy
icon: network
permalink: "/hi/security/how-to-follow-the-role-hierarchy/"
video: bMAmFPI1qLY
start: 398.6
end: 481.8
moments:
- at: 398
  label: आपका रोल path में है
- at: 424
  label: सेल्स वाले को क्या दिखता है
- at: 436
  label: मैनेजर को क्या दिखता है
- at: 462
  label: सबसे ऊपर के रोल को क्या दिखता है
questions:
- q: मैनेजर को डेटासेट में पूरी टीम की opportunity कैसे दिखाएँगे?
  a: UserRole ऑब्जेक्ट को flatten करें ताकि हर owner के पास उसके ऊपर के सारे रोल की लिस्ट हो, उसे डेटासेट में जोड़ें, और predicate में उस लिस्ट की तुलना $User.UserRoleId से करें।
- q: डेटाफ़्लो में flatten किस काम आता है?
  a: hierarchy के लिए, जैसे रोल। वह लेवल ऊपर चढ़ता है और हर रिकॉर्ड के सारे पेरेंट रखता है, फ़िल्टर के लिए multi-value फ़ील्ड के रूप में और पढ़ने के लिए path के रूप में।
snippets:
- title: अपने रिकॉर्ड, या नीचे के रोल के रिकॉर्ड
  lang: text
  code: '''Owner.Role.Roles'' == "$User.UserRoleId" || ''OwnerId'' == "$User.Id"

    '
- title: डेटाफ़्लो में role hierarchy flatten करें
  lang: json
  code: |
    "Flatten_UserRole": {
      "action": "flatten",
      "parameters": {
        "source": "Extract_UserRole",
        "self_field": "Id",
        "parent_field": "ParentRoleId",
        "multi_field": "Roles",
        "path_field": "RolePath"
      }
    }
links:
- title: 'Salesforce: Analytics security guide (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
मैनेजर को अपने और अपने नीचे के सबके रिकॉर्ड दिखने चाहिए। सिर्फ़ owner की जाँच यह नहीं कर सकती, क्योंकि रो अपने owner को जानती है, owner के मैनेजर को नहीं।

इसलिए डेटासेट को एक और फ़ील्ड चाहिए: owner के ऊपर के सारे रोल की लिस्ट। **flatten** स्टेप इसे Salesforce role hierarchy से बनाता है, और जॉब इसे owner के ज़रिए हर रो में जोड़ता है।

फिर predicate में "or" से जुड़ी दो शर्तें होती हैं:

- रो मेरी है, या
- मेरा रोल owner के ऊपर के रोल की लिस्ट में है।

एक छोटी टीम लें जिसमें Zoe, Victor को रिपोर्ट करती है और Victor, Maria को। Zoe को सिर्फ़ अपनी डील दिखती हैं। Victor को अपनी और Zoe की। Maria के पास कुछ नहीं है, फिर भी उसे सब दिखती हैं, क्योंकि उसका रोल हर owner के ऊपर है।

पहली शर्त रखें। उसके बिना सेल्स वाले को अपनी डील भी न दिखें।
