---
title: أفضل 10 مع Other في SAQL بـ offset وunion
description: اعرض أكبر عشرة حسابات واجمع الباقين في عمود واحد اسمه Other. استخدم limit للأول وoffset للبقية وunion لضمهما.
lang: ar
section: saql
number: 13
slug: how-to-show-top-10-and-other
nav: أفضل 10 وOther
icon: trophy
permalink: "/ar/saql/how-to-show-top-10-and-other/"
video: i0cy9wol9Oo
start: 668.7
end: 944.5
moments:
- at: 668
  label: 'السؤال: العشرة الأوائل والبقية'
- at: 743
  label: 'الجزء الأول: limit 10'
- at: 768
  label: حمّل مجموعة البيانات مرة واحدة
- at: 809
  label: 'الجزء الثاني: offset 10'
- at: 862
  label: ضع البقية في Other
- at: 911
  label: ضم الاثنين وارسم المخطط
questions:
- q: بأي ترتيب تأتي order وoffset وlimit؟
  a: order أولًا، ثم offset، ثم limit. offset دون ترتيب لا معنى له، لأن الصفوف المتخطاة قد تكون أي صفوف.
- q: لماذا يكون مخطط أفضل 10 دون "Other" مضللًا أحيانًا؟
  a: لا يرى المستخدمون كم ينقص. قد تكون عشرة حسابات معظم الأعمال أو جزءًا صغيرًا منها فقط.
- q: ماذا تفعل group by all؟
  a: تضع كل الصفوف في مجموعة واحدة، فتُرجع المجاميع صفًا واحدًا للإجمالي.
snippets:
- title: أكبر عشرة حسابات وOther
  lang: saql
  code: |
    data = load "opportunities";
    top10 = group data by 'Account.Name';
    top10 = foreach top10 generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    top10 = order top10 by 'sum_Amount' desc;
    top10 = limit top10 10;
    rest = group data by 'Account.Name';
    rest = foreach rest generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    rest = order rest by 'sum_Amount' desc;
    rest = offset rest 10;
    rest = group rest by all;
    rest = foreach rest generate "Other" as 'Account', sum('sum_Amount') as 'sum_Amount';
    final = union top10, rest;
links:
- title: 'دليل SAQL: offset'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-offset.html
---
يخفي مخطط أفضل عشرة بقية الأعمال. عمود إضافي واحد، "Other"، يبين حجم تلك البقية.

1. حمّل مجموعة البيانات مرة واحدة وأعط ذلك التيار اسمه الخاص.
2. **الجزء الأول.** جمّع حسب الحساب، واجمع المبلغ، ورتّب من الأعلى إلى الأدنى وخذ عشرة صفوف بـ `limit`.
3. **الجزء الثاني.** نفّذ التجميع والترتيب نفسيهما، لكن تخطَّ أول عشرة صفوف بـ `offset`.
4. ضع الباقي في مجموعة واحدة وسمِّها "Other".
5. ضم الجزأين بـ `union`.

يجب أن يستخدم الجزآن ترتيب الفرز نفسه. وإلا قد يظهر حساب في العشرة الأوائل وفي "Other"، أو في أي منهما.

ويجب أن تكون أسماء الحقول نفسها أيضًا، وإلا لا تستطيع `union` محاذاتها.

يمكنك اختبار offset بسهولة: اضبطه على 9 فيظهر الحساب العاشر أول البقية. أعده إلى 10 فيختفي.
