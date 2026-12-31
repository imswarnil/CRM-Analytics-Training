---
title: রেসিপিতে অপরচুনিটির বয়স হিসাব
nav: অপরচুনিটির বয়স
description: Date Difference বোতাম বা datediff দিয়ে দুই তারিখের মাঝের দিন গুনুন, আর case দিয়ে খোলা ডিল আজ পর্যন্ত মাপুন।
lang: bn
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/bn/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1120
end: 1428
moments:
- at: 1120
  label: ডিল কত দিন খোলা ছিল
- at: 1146
  label: কোড ছাড়া Date Difference
- at: 1197
  label: ঋণাত্মক ফল ঠিক করুন
- at: 1246
  label: একই জিনিস ফর্মুলায়
- at: 1287
  label: এখনো খোলা ডিলের case
- at: 1364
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
links:
- title: 'Salesforce Blogger: রেসিপিতে তারিখ সহজ করা'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
বয়স হলো তৈরির তারিখ থেকে ক্লোজ ডেট পর্যন্ত দিনের সংখ্যা।

**কোড ছাড়া।** তৈরির তারিখ সিলেক্ট করে ফর্মুলা মেনু খুলে **Date Difference** বাছুন। শেষ হিসেবে ক্লোজ ডেট দিন। ফল ঋণাত্মক হলে ভুল তারিখ থেকে শুরু করেছেন।

**ফর্মুলায়।** `datediff` আগে শেষ তারিখ ও পরে শুরুর তারিখ নেয়। নিয়মে শর্ত থাকলে এই রূপ লাগে।

খোলা ডিলে একটি শর্ত লাগে: আজ পর্যন্ত গুনুন, আর ক্লোজ ডেট শুধু শেষ ডিলে। `case` স্টেটমেন্ট তা করে। ভিডিও যাচাই করে ক্লোজ ডেট খালি কি না। স্ট্যান্ডার্ড অপরচুনিটিতে কখনো খালি থাকে না, কারণ Salesforce প্রত্যাশিত তারিখ দিয়ে ভরে। স্নিপেটের মতো closed flag যাচাই করুন।

আউটপুট দশমিকহীন সংখ্যা করুন। অনুপস্থিত তারিখ দৃশ্যমান রাখতে default মান খালি রাখুন। শূন্য প্রথম দিনেই ক্লোজ হওয়া ডিলের মতো দেখায়।

রেসিপিতে করুন, তাহলে প্রতিটি ড্যাশবোর্ড একই বয়স দেখায়।
