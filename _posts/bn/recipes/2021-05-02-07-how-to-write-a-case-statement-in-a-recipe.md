---
title: 'রেসিপিতে case স্টেটমেন্ট: খালি তারিখসহ date difference'
nav: Case স্টেটমেন্ট ফর্মুলা
description: datediff কাস্টম ফর্মুলায় লিখুন, case স্টেটমেন্ট দিন যাতে ক্লোজ ডেটহীন রেকর্ড আজ পর্যন্ত গোনা হয়, আর আউটপুট টাইপ ও default সেট করুন।
lang: bn
section: recipes
number: 7
slug: how-to-write-a-case-statement-in-a-recipe
icon: split
permalink: "/bn/recipes/how-to-write-a-case-statement-in-a-recipe/"
video: RwAjt3m4uBU
start: 1241.6
end: 1427.8
moments:
- at: 1241
  label: datediff ফর্মুলায় লিখুন
- at: 1274
  label: খালি ক্লোজ ডেটের case
- at: 1341
  label: else শাখা
- at: 1371
  label: আউটপুট টাইপ ও default মান
questions:
- q: রেসিপিতে datediff-কে তারিখ কোন ক্রমে দেন?
  a: আগে শেষ তারিখ, তারপর শুরুর তারিখ। উল্টালে ঋণাত্মক সংখ্যা পাবেন।
- q: খোলা অপরচুনিটি খুঁজতে খালি ক্লোজ ডেট যাচাই কেন যথেষ্ট নয়?
  a: Salesforce প্রতিটি অপরচুনিটিতে ক্লোজ ডেট বাধ্যতামূলক করে, তাই খোলা ডিলে প্রত্যাশিত তারিখ থাকে। ডিল শেষ কি না জানতে IsClosed ব্যবহার করুন।
snippets:
- title: দিনে বয়স, খোলা ডিল আজ পর্যন্ত
  lang: text
  code: |
    case
      when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
      else datediff(now(), CreatedDate)
    end
---
কাস্টম ফর্মুলায় এমন শর্ত যোগ করা যায় যা Date Difference অপশনে নেই।

`datediff` আগে শেষ তারিখ ও পরে শুরুর তারিখ নেয়। `now()` হলো আজ। `case` স্টেটমেন্ট বেছে দেয় কোন শেষ তারিখ নেবেন:

1. একটি transformation-এ **Custom Formula** খুলুন।
2. লিখুন `case when` ক্লোজ ডেট null, তাহলে তৈরির তারিখ থেকে `now()` পর্যন্ত দিন।
3. `else`-এ তৈরির তারিখ থেকে ক্লোজ ডেট পর্যন্ত দিন নিন।
4. আউটপুট টাইপ সংখ্যা দিন। দশমিক লাগে না।
5. ফিল্ডের নাম দিয়ে Apply-এ ক্লিক করুন।

**Default মান।** অনুপস্থিত মান দৃশ্যমান রাখতে চাইলে খালি রাখুন। শূন্য প্রথম দিনেই ক্লোজ হওয়া ডিলের মতো দেখায়।

**কী ভুল হয়।** স্ট্যান্ডার্ড অপরচুনিটিতে ক্লোজ ডেট কখনো খালি থাকে না, কারণ তাতে প্রত্যাশিত তারিখ থাকে। বরং স্নিপেটের মতো closed flag যাচাই করুন।
