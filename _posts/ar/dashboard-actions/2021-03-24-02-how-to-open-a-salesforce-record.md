---
title: افتح سجل Salesforce من لوحة المعلومات
description: 'اضبط إجراءً على اسم الفرصة: اختر الكائن، وحقل مجموعة البيانات الذي يحمل معرّف السجل، وهل يفتح المستخدم السجل أو يشغّل إجراءات سريعة.'
lang: ar
section: dashboard-actions
number: 2
slug: how-to-open-a-salesforce-record
nav: فتح سجل
icon: external-link
permalink: "/ar/dashboard-actions/how-to-open-a-salesforce-record/"
video: vr5qqwdUbac
start: 169.5
end: 283.0
moments:
- at: 169
  label: اختر الحقل الذي يضغطه المستخدم
- at: 183
  label: اختر الكائن المراد فتحه
- at: 197
  label: يجب أن تحمل المجموعة معرّف السجل
- at: 223
  label: حقول العرض
- at: 247
  label: افتح السجل أو شغّل إجراءات سريعة
questions:
- q: إجراء لا يفتح شيئًا أو يفتح سجلًا خاطئًا. ما الذي تتحقق منه أولًا؟
  a: تحقق من حقل معرّف السجل في إعداد الإجراء. يجب أن يحمل معرّف الكائن الذي اخترته، مثل Opportunity ID لكائن Opportunity.
- q: هل يمكن لمستخدم تعديل سجل عبر إجراء في لوحة المعلومات دون صلاحية الوصول إليه؟
  a: لا. يعمل الإجراء بصلاحيات المستخدم نفسه في Salesforce. إذا لم يستطع فتح السجل أو تعديله في Salesforce، فالإجراء لا يغيّر ذلك.
snippets:
- title: إعدادات اسم الفرصة
  lang: text
  code: |
    Dataset field:              Opportunity Name
    Salesforce object:          Opportunity
    Record ID field:            Opportunity ID
    Display fields:             Opportunity Name
    Open Salesforce record:     on
    Perform Salesforce actions: all actions
---
الهدف: كلما رأى شخص اسم فرصة، يمكنه الانتقال إلى تلك الفرصة.

في **Configure Actions**، اختر الحقل Name واملأ اللوحة:

1. **Salesforce object**: نوع السجل الذي تريد فتحه، وهو هنا Opportunity.
2. **Record ID field**: الحقل في مجموعة البيانات الذي يحمل معرّف ذلك السجل، وهو هنا Opportunity ID.
3. **Display fields**: ما يُعرض إذا كان على المستخدم الاختيار بين عدة سجلات. الاسم الواحد هنا يقود إلى فرصة واحدة، فالاسم وحده يكفي.
4. **Open Salesforce record**: فعّله.
5. **Perform Salesforce actions**: اسمح بكل الإجراءات السريعة للكائن، أو اختر بعضها.

توجد أيضًا خيارات للسجلات في عدة بيئات، ولعنوان URL مخصص بقيم من الصف.

معظم حالات الفشل تأتي من المعرّف. إذا أسقطت الوصفة Opportunity ID لتوفير المساحة، فلن يجد الإجراء ما يفتحه. أبقِ حقل المعرّف في مجموعة البيانات حتى لو لم يعرضه أي مخطط.
