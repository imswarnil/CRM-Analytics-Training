---
title: "بنية CRM Analytics: كيف تنتقل البيانات"
description: "تأتي البيانات من كائنات Salesforce أو الموصلات أو ملفات CSV أو API، ثم تُحضَّر وتغذي مجموعات البيانات واللوحات. الاتصال المباشر قد يغني عن النسخ."
lang: ar
section: crm-analytics-basics
number: 3
slug: crm-analytics-architecture
icon: network
permalink: /ar/crm-analytics-basics/crm-analytics-architecture/
video: "aPwndqsmaGk"
start: 515
end: 662
moments:
  - at: 515
    label: "طرق إدخال البيانات"
  - at: 581
    label: "الاتصالات المباشرة واتصالات الإخراج"
  - at: 628
    label: "لماذا لا يبطئ بيئة Salesforce لديك"
questions:
  - q: "كيف تدخل البيانات إلى CRM Analytics؟"
    a: "عبر اتصال Salesforce المحلي، أو موصلات السحابات الأخرى، أو رفع ملف CSV، أو External Data API التي تستطيع أدوات ETL استخدامها أيضًا."
  - q: "ما هي مجموعة البيانات المباشرة (live dataset)؟"
    a: "هي مجموعة بيانات تستعلم مباشرة من مصدر خارجي مثل Snowflake دون نسخ الصفوف. استخدمها عندما تكون البيانات أكبر من أن تُنسخ أو يجب أن تكون حديثة دائمًا."
---
