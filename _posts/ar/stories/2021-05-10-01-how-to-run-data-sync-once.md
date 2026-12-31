---
title: شغّل مزامنة البيانات مرة قبل أول تمرين Einstein
nav: شغّل المزامنة مرة
description: في بيئة التدريب، شغّل مزامنة البيانات مرة في Data Manager ليكون لكائن Daily Sales بيانات في CRM Analytics قبل أن تنشئ منه مجموعة بيانات.
lang: ar
section: stories
number: 1
slug: how-to-run-data-sync-once
icon: refresh-cw
permalink: "/ar/stories/how-to-run-data-sync-once/"
video: yys0c9zPyj4
start: 86.1
end: 181.0
moments:
- at: 86
  label: خطوة لبيئات التدريب
- at: 104
  label: سجّل الدخول وافتح Analytics Studio
- at: 123
  label: افتح Data Manager
- at: 140
  label: تحقق من كائن Daily Sales
- at: 154
  label: شغّل المزامنة الآن
questions:
- q: ماذا تفعل مزامنة البيانات في CRM Analytics؟
  a: تنسخ البيانات من كائنات Salesforce إلى CRM Analytics. ثم يمكن للوصفات والتدفقات استخدام النسخة المتزامنة.
- q: كائن موجود في الاتصال لكن لا بيانات له في CRM Analytics. ماذا تتحقق منه؟
  a: تحقق هل عملت المزامنة له من قبل. إن لم تعمل، فشغّل الاتصال وانتظر حتى تنتهي المهمة.
---
هذه الخطوة مهمة في بيئة تدريب جديدة. الكائن المخصص **Daily Sales** وسجلاته موجودة هناك أصلًا، لكن CRM Analytics قد لا يكون نسخها بعد.

1. سجّل الدخول في login.salesforce.com بمستخدم بيئة التدريب.
2. افتح Analytics Studio واذهب إلى **Data Manager**.
3. انظر إلى الاتصال واعثر على كائن Daily Sales. تحقق هل عمل من قبل.
4. إن لم يعمل، فشغّل الاتصال كله الآن. سيزامن كل الكائنات فيه.

تحتاج إلى هذا مرة واحدة فقط لهذا التمرين، وفقط إذا لم تشغّله لتمرين سابق، مثل لوحات المعلومات أو مجموعات البيانات. يمكن للمزامنة أن تعمل في الخلفية بينما تنظر إلى السجلات في Salesforce.

إذا تخطيتها، فقد يبدو الكائن فارغًا عندما تبني مجموعة البيانات. تغيرت الشاشات منذ 2021، فقد تختلف الأسماء في Data Manager قليلًا.
