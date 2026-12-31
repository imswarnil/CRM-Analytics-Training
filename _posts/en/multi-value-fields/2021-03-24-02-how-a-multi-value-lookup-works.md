---
title: "How a multi-value lookup adds child data"
nav: "How it works"
description: "A multi-value lookup brings child records up to the parent: numbers are added together and text becomes a list. See which fields are worth taking."
lang: en
section: multi-value-fields
number: 2
slug: how-a-multi-value-lookup-works
icon: combine
permalink: /en/multi-value-fields/how-a-multi-value-lookup-works/
video: "pjW57Q8pi70"
start: 103
end: 279
moments:
  - at: 103
    label: "Bring details to a higher level"
  - at: 148
    label: "Many rows become one"
  - at: 164
    label: "Text is listed, numbers are added"
  - at: 222
    label: "Fields that mislead"
  - at: 250
    label: "When to use it"
questions:
  - q: "What happens to numbers and to text in a multi-value lookup?"
    a: "Numbers from the matching rows are added into one value. Text values are kept together as a multi-value field."
  - q: "Why should you not bring a unit price up with a multi-value lookup?"
    a: "The prices of all products would be added together, and that sum has no meaning. Take only numbers that can be added, such as amount or quantity."
links:
  - title: "Salesforce Developers: limit multivalue fields"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-performance-multivalue-fields.html
---
A normal lookup goes up. You start from products, the detail, and add fields of the opportunity, the parent. A multi-value lookup goes the other way: you start from the opportunity and add something from its products.

One opportunity can have many products, so many rows must become one. This is what happens:

- **Numbers are added.** Three product amounts become one total.
- **Text is collected.** Three product names become one field with three values.
- **Dates** have no useful result, so leave them out.

You keep one row per opportunity and gain a total from below. That often saves you a second dataset on the dashboard.

Choose the numbers with care. The total amount makes sense. The unit price does not, because three added prices describe nothing, and still it looks like a real number in the dataset.

Use the collected text for filters only. Salesforce's own advice is not to group by a multi-value field, because it is slow and the result is not defined.
