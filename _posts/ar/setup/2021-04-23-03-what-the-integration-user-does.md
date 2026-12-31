---
title: "ما هو Analytics Integration User؟"
description: "يقرأ CRM Analytics بيانات Salesforce عبر Integration User. امنحه حق قراءة الكائنات والحقول المخصصة، ولا تحذفه أبدًا."
lang: ar
section: setup
number: 3
slug: what-the-integration-user-does
nav: "شرح Integration User"
icon: plug
permalink: /ar/setup/what-the-integration-user-does/
video: "0UrasqsdHXU"
start: 124
end: 233
moments:
  - at: 124
    label: "من يقرأ بيانات Salesforce لديك"
  - at: 160
    label: "امنح الوصول إلى الحقول المخصصة"
  - at: 190
    label: "لغته تحدد لغة قيم بياناتك"
questions:
  - q: "تفشل مزامنة البيانات لأنها لا تستطيع قراءة حقل. ما السبب المرجح؟"
    a: "لا يملك Integration User حق قراءة هذا الحقل. امنحه الوصول على مستوى الحقل، ثم شغّل المزامنة من جديد."
  - q: "يستطيع Integration User قراءة سجلات كثيرة. كيف تحافظ على خصوصية البيانات؟"
    a: "وصوله يحدد فقط ما يدخل من بيانات. استخدم مشاركة التطبيق والأمان على مستوى الصف في مجموعة البيانات لتقييد ما يراه كل شخص."
links:
  - title: "Trailhead: أمان البيانات في CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
عندما ينسخ CRM Analytics البيانات من Salesforce، يحتاج إلى مستخدم يقرؤها. هذا هو Analytics Integration User. تنشئه Salesforce لك. لا تحذفه، وإلا توقف تحميل البيانات.

يستطيع افتراضيًا قراءة معظم الكائنات والحقول القياسية، لكنه لا يرى كائناتك وحقولك المخصصة تلقائيًا. عندما تضيف كائنًا أو حقلًا مخصصًا:

1. امنح Integration User حق قراءة الكائن.
2. امنحه حق قراءة كل حقل عبر الأمان على مستوى الحقل.
3. شغّل المزامنة من جديد وراجع التحذيرات.

هذا أول ما تراجعه عندما تشتكي المزامنة من حقل تراه أنت بوضوح. فصلاحياتك أنت لا أثر لها هنا.

ولهذا المستخدم أثر ثانٍ يفاجئ الناس. لغته تحدد لغة **القيم** المحمّلة، مثل مراحل الفرص. إذا وصلت المراحل بالإنجليزية وكان يجب أن تكون بالإسبانية، فراجع لغة هذا المستخدم وإعداداته المحلية. أما عناوين لوحات المعلومات وترويساتها فلا تأتي منه.
