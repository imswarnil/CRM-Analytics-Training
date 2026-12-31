---
title: اطرح الأسئلة بكلمات عادية
nav: اسأل بكلمات عادية
description: اكتب سؤالًا مثل "amount by industry" واحصل على مخطط. اعرف أي إعداد تفعّله وكيف تصوغ السؤال لينجح.
lang: ar
section: explore-data
number: 6
slug: how-to-ask-questions-in-plain-words
icon: message-circle-question-mark
permalink: "/ar/explore-data/how-to-ask-questions-in-plain-words/"
video: G3NLtd5A1VM
start: 890.5
end: 996.2
moments:
- at: 890
  label: لماذا تهم الأسئلة المكتوبة
- at: 919
  label: الإعداد وراءها
- at: 945
  label: ضع المقياس أولًا
- at: 970
  label: الألوان تنتقل معها
questions:
- q: مربع الأسئلة المكتوبة مفقود في العدسة. ما الذي تتحقق منه؟
  a: تحقق من أن Enable Conversational Exploration مفعّل ضمن إعدادات Analytics في Setup.
- q: كيف تجهّز مجموعة بيانات لتعمل الأسئلة المكتوبة جيدًا؟
  a: أعط الحقول الأسماء التي يستخدمها الناس في كلامهم، مثل Account Name أو Industry، وأخف الحقول التي لا يحتاجها أحد. عندها تكون الاقتراحات أسهل فهمًا.
links:
- title: 'Trailhead: أنشئ لوحة معلومات باستعلام حواري'
  url: https://trailhead.salesforce.com/content/learn/projects/quick-start-einstein-analytics/create-a-dashboard-and-query
---
يمكنك كتابة سؤال وترك العدسة تبني المخطط. يسمي Salesforce هذا الاستكشاف الحواري (conversational exploration). وهو يساعد من لا يعرف أي زر يجمّع البيانات.

يفعّله مسؤول مرة واحدة، في Setup ضمن إعدادات Analytics.

ثم افتح مجموعة بيانات واكتب. ابدأ بالمقياس، ثم قل كيف تقسّمه:

- `amount by industry`
- السؤال نفسه مع إضافة نوع الحساب كمجموعة ثانية

وأنت تكتب، تظهر اقتراحات. اختر ما يسمي الحقل الصحيح، لأن "industry" قد تكون في أكثر من كائن. يتغير المخطط فورًا، ويمكنك المتابعة بأدوات العدسة المعتادة من هناك.

تُستخدم هنا أيضًا التسميات والألوان التي ضبطتها في لوحة Fields. وهذا سبب وجيه للقيام بذلك العمل أولًا: يكتب الناس "rep name" لا `OwnerId.Name`.

إذا بدا الجواب غريبًا، فاقرأ ما يقول المخطط إنه يقيسه. السبب المعتاد حقل مشابه اختير من الاقتراحات، لا حساب خاطئ.
