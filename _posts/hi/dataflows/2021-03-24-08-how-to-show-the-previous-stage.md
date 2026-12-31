---
title: पिछली stage और amount का बदलाव दिखाएँ
description: 'तीन computeRelative फ़ील्ड बनाएँ: पिछली stage, up या down status, और amount का प्रतिशत बदलाव। फिर डेटासेट register करके चलाएँ।'
lang: hi
section: dataflows
number: 8
slug: how-to-show-the-previous-stage
nav: पिछली stage और बदलाव
icon: trending-up
permalink: "/hi/dataflows/how-to-show-the-previous-stage/"
video: fiVVRLc58Yw
start: 1514.8
end: 1776.6
moments:
- at: 1514
  label: source फ़ील्ड से पिछली stage
- at: 1587
  label: SAQL से up, down या no change
- at: 1613
  label: टेक्स्ट में तीर का आइकन जोड़ें
- at: 1662
  label: amount में प्रतिशत बदलाव
- at: 1715
  label: डेटासेट register करें और चलाएँ
questions:
- q: computeRelative में source फ़ील्ड कब और SAQL expression कब लगाते हैं?
  a: दूसरी रो से एक वैल्यू कॉपी करने को source फ़ील्ड लें। तुलना या कैलकुलेशन के लिए SAQL expression, जैसे current(Amount) minus previous(Amount)।
- q: पिछली रो से प्रतिशत बदलाव कैसे लिखेंगे?
  a: "(current(Amount) - previous(Amount)) / previous(Amount) * 100। पहली रो के लिए default दें, जिसका पिछला amount नहीं है।"
snippets:
- title: status और प्रतिशत बदलाव
  lang: json
  code: |
    [
      {
        "name": "ChangeStatus",
        "label": "Change Status",
        "expression": {
          "saqlExpression": "case when current(Amount) > previous(Amount) then \"Up\" when current(Amount) < previous(Amount) then \"Down\" else \"No Change\" end",
          "type": "Text",
          "default": "No Change"
        }
      },
      {
        "name": "AmountChangePct",
        "label": "Amount Change %",
        "expression": {
          "saqlExpression": "(current(Amount) - previous(Amount)) / previous(Amount) * 100",
          "type": "Numeric",
          "scale": 2,
          "default": "0"
        }
      }
    ]
---
computeRelative नोड का हर फ़ील्ड दो प्रकार में से एक है।

**Source field।** आप वैल्यू जस की तस कॉपी करते हैं। पिछली stage के लिए stage फ़ील्ड चुनें, offset previous रखें, और default "N/A" दें।

**SAQL expression।** आप तुलना या कैलकुलेशन करते हैं। हर फ़ील्ड को `current()` या `previous()` में लपेटें।

- status फ़ील्ड एक `case` है: पहले से ज़्यादा हो तो up, कम हो तो down, बाकी सब no change। आप टेक्स्ट में तीर का चिह्न भी पेस्ट कर सकते हैं।
- प्रतिशत फ़ील्ड अंतर लेता है, उसे पुराने amount से भाग देता है और 100 से गुणा करता है। टाइप Numeric रखें और तय करें कि कितने दशमलव चाहिए।

हर डील के पहले स्नैपशॉट का कोई पिछला amount नहीं, इसलिए default दें। ज़ीरो चार्ट में इस्तेमाल करना आसान है, पर वह "no change" जैसा भी लगता है।

register नोड से खत्म करें, फिर update करें, चलाएँ, और कुछ रो हाथ से जाँचें।
