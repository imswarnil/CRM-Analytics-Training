---
title: ড্যাশবোর্ড ও Lightning কম্পোনেন্ট যুক্ত করুন
nav: Lightning ইভেন্ট
description: Analytics SDK দিয়ে ড্যাশবোর্ডের ক্লিক Lightning কম্পোনেন্ট আপডেট করতে পারে, আর কম্পোনেন্ট একই পেজের ড্যাশবোর্ড ফিল্টার করতে পারে।
lang: bn
section: go-live
number: 4
slug: how-to-connect-lightning-components
icon: plug-zap
permalink: "/bn/go-live/how-to-connect-lightning-components/"
video: "-_XMAbPTbW4"
start: 260.6
end: 338.2
moments:
- at: 260
  label: SDK কীসের জন্য
- at: 274
  label: যে দক্ষতা লাগে
- at: 286
  label: এমন ক্লিক যা অন্যরা শুনতে পায়
- at: 315
  label: আরও কোথায় পড়বেন
questions:
- q: Lightning কম্পোনেন্ট কীভাবে এমবেড করা ড্যাশবোর্ডে ফিল্টার বসাতে পারে?
  a: এটি wave:update ইভেন্ট ফায়ার করে, সঙ্গে JSON স্ট্রিং হিসেবে ফিল্টার, ড্যাশবোর্ডের developer name ও টাইপ "dashboard"।
- q: এমবেড করা ড্যাশবোর্ডের জন্য কখন SDK বাড়াবাড়ি?
  a: যখন শুধু পেজের রেকর্ড দিয়ে ফিল্টার করতে হয়। Lightning App Builder-এর ড্যাশবোর্ড কম্পোনেন্টে তার ফিল্টার সেটিং আছে, কোড লাগে না।
snippets:
- title: Aura কম্পোনেন্ট থেকে এমবেড করা ড্যাশবোর্ড ফিল্টার
  lang: js
  code: |
    ({
      showWonDeals: function (component) {
        var filter = {
          datasets: {
            opportunities: [
              { fields: ["StageName"], selection: ["Closed Won"] }
            ]
          }
        };
        var evt = $A.get("e.wave:update");
        evt.setParams({
          value: JSON.stringify(filter),
          devName: component.get("v.dashboardName"),
          type: "dashboard"
        });
        evt.fire();
      }
    })
links:
- title: 'Salesforce Developers: update ইভেন্টের উদাহরণ'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example1.html
- title: 'Salesforce Developers: selectionChanged ইভেন্টের উদাহরণ'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example2.html
---
কোড ছাড়াই Lightning পেজে ড্যাশবোর্ড বসানো যায়। Analytics SDK হলো পরের ধাপের জন্য: যখন পেজের ড্যাশবোর্ড ও অন্য কম্পোনেন্টের একে অপরের প্রতি সাড়া দেওয়া উচিত।

এটি ইভেন্ট দিয়ে কাজ করে, দুই দিকেই:

- **ড্যাশবোর্ড থেকে।** ইউজার একটি বার বাছলেন। ড্যাশবোর্ড বাছাই করা রোসহ `wave:selectionChanged` পাঠায়, আর আপনার কম্পোনেন্ট মিলে যাওয়া রেকর্ড দেখাতে পারে।
- **ড্যাশবোর্ডে।** ইউজার আপনার কম্পোনেন্টে একটি মান বাছলেন। এটি `wave:update` পাঠায়, আর ড্যাশবোর্ড নিজেকে ফিল্টার করে।

এর জন্য কিছু Salesforce ডেভেলপমেন্ট লাগে: কম্পোনেন্ট, ইভেন্ট ও JavaScript। ড্যাশবোর্ড বানানোর পাশাপাশি এটি ভালো একটি দক্ষতা, কারণ অল্প মানুষই দুই দিক জানেন।

ফিল্টার কিছু না করলে আগে নামগুলো যাচাই করুন। ইভেন্টে লাগে ড্যাশবোর্ড ও ডেটাসেটের developer name, স্ক্রিনে দেখা লেবেল নয়। ভুল নামে সাধারণত কোনো দৃশ্যমান এরর আসে না।

কোড লেখার আগে স্ট্যান্ডার্ড ড্যাশবোর্ড কম্পোনেন্টের ফিল্টার সেটিং চেষ্টা করুন। অনেক রেকর্ড পেজের জন্য সেটাই যথেষ্ট।
