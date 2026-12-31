---
title: ডেটাসেটে multi-select picklist কীভাবে পড়বেন
nav: মাল্টি-সিলেক্ট পিকলিস্ট
description: multi-select picklist-কে multi-value হিসেবে মার্ক করে সেপারেটর দিন, যাতে CRM Analytics পুরো টেক্সটকে এক মান না ধরে প্রতিটি পছন্দ গোনে।
lang: bn
section: multi-value-fields
number: 1
slug: how-to-read-a-multi-select-picklist
icon: list-checks
permalink: "/bn/multi-value-fields/how-to-read-a-multi-select-picklist/"
video: pjW57Q8pi70
start: 3.5
end: 101.6
moments:
- at: 3
  label: এই ফিল্ডগুলো কোথা থেকে আসে
- at: 43
  label: ডেটাফ্লোতে ফিল্ডটি এডিট করুন
- at: 77
  label: সেপারেটর সেট করুন
questions:
- q: multi-select picklist অনুযায়ী চার্টে "Email;Phone"-এর মতো বার দেখা যায়। কীভাবে ঠিক করবেন?
  a: CRM Analytics-কে জানান ফিল্ডটি multi-value এবং সেপারেটর দিন, Salesforce পিকলিস্টের জন্য সেমিকোলন। তখন প্রতিটি পছন্দ আলাদা মান।
- q: multi-value ফিল্ডে গ্রুপ করা চার্টের যোগফল মোটের চেয়ে বেশি হতে পারে কেন?
  a: দুটি পছন্দের রেকর্ড প্রতিটি পছন্দের নিচে একবার করে গোনা হয়। বারগুলো আলাদা আলাদা ঠিক, কিন্তু যোগ করা যায় না।
snippets:
- title: ডেটাফ্লোর digest নোডে একটি multi-value ফিল্ড
  lang: json
  code: |
    "Load_Accounts": {
      "action": "sfdcDigest",
      "parameters": {
        "object": "Account",
        "fields": [
          { "name": "Id" },
          { "name": "Name" },
          {
            "name": "Interests__c",
            "isMultiValue": true,
            "multiValueSeparator": ";"
          }
        ]
      }
    }
links:
- title: 'Salesforce Developers: SAQL-এ multivalue ফিল্ড'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-multivalue.html
---
কিছু ফিল্ডে এক রেকর্ডে একাধিক মান থাকে: multi-select picklist, টিম মেম্বারদের তালিকা, বা কমা দিয়ে আলাদা করা নামের CSV কলাম।

সাহায্য না পেলে CRM Analytics এমন ফিল্ডকে একটি লম্বা টেক্সট হিসেবে পড়ে। "Customer;Partner" তখন "Customer" ও "Partner"-এর পাশে আলাদা একটি মান হয়ে যায়, আর Customer-এ ফিল্টার করলে সেই রেকর্ড বাদ পড়ে।

সমাধানটি করা হয় যেখানে অবজেক্ট পড়া হয়, অর্থাৎ ডেটাফ্লোতে:

1. অবজেক্টের digest নোড খুলুন।
2. বাছাই করা ফিল্ডে গিয়ে দরকারিটি এডিট করুন।
3. multi-value হিসেবে মার্ক করুন।
4. সেপারেটর লিখুন। Salesforce multi-select picklist-এর জন্য এটি সেমিকোলন।

এখন দুটি পছন্দের রেকর্ড দুটোর নিচেই পাওয়া যায়। একটি রেকর্ডে "Customer" আর অন্যটিতে "Customer;Client" থাকলে Customer-এর কাউন্ট হয় দুই।

সিম্পল ডেটাসেট বিল্ডারে এই সেটিং নেই, তাই ডেটাফ্লো এডিটর লাগে। আসল রেকর্ড দিয়ে সেপারেটর যাচাই করুন, কারণ ভুল সেপারেটরে কোনো এরর আসে না, লম্বা টেক্সট যেমন ছিল তেমনই থাকে।
