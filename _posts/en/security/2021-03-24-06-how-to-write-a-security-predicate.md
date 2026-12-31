---
title: "Security predicate syntax: quotes and spaces"
nav: "Predicate syntax"
description: "Single quotes for the field, double quotes for the value, a space on each side of the operator. The syntax rules that stop predicate errors."
lang: en
section: security
number: 6
slug: how-to-write-a-security-predicate
icon: quote
permalink: /en/security/how-to-write-a-security-predicate/
video: "bMAmFPI1qLY"
start: 604
end: 677
moments:
  - at: 604
    label: "What the role path looks like"
  - at: 632
    label: "Spaces, quotes and escapes"
  - at: 645
    label: "Find the security guide"
questions:
  - q: "Why does the predicate 'Amount'>100 fail?"
    a: "There must be at least one space on each side of the operator. The correct form is 'Amount' > 100."
  - q: "How do you test a security predicate before users see the dataset?"
    a: "Log in as users of different kinds, for example a salesperson, a manager and someone with no records, and compare their row counts with Salesforce."
snippets:
  - title: "The same predicate in two places"
    lang: text
    code: |
      On the dataset's edit page:
      'OwnerId' == "$User.Id"

      Inside dataflow JSON:
      "rowLevelSecurityFilter": "'OwnerId' == \"$User.Id\""
  - title: "Two conditions with brackets"
    lang: text
    code: |
      ('Amount' > 4000 || 'StageName' == "Closed Won") && 'Region' == "EMEA"
links:
  - title: "Salesforce: Analytics security guide (PDF)"
    url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Predicates are short, and one missing character breaks them. These are the rules that matter most:

- The field name goes in **single quotes**, a text value in **double quotes**.
- Put a **space** on each side of `==`, `>`, `&&` and `||`.
- The whole expression is **case-sensitive**: field names and values.
- It may have at most 5,000 characters.
- An apostrophe inside a name needs a backslash before it.

When you write the predicate in a dataflow's JSON, it sits inside a text that already has double quotes. The inner ones need a backslash there. On the dataset's edit page they do not, so a line copied from one place to the other has to be changed.

A mistake is not always reported when you save. Users can be the first to meet it, as an error on every chart. So open a lens on the dataset right after each change.

The full list of operators is at the end of Salesforce's security guide.
