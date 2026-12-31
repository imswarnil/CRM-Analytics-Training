---
title: "computeExpression: add a field in a dataflow"
description: "Add a computeExpression node to a dataflow and use a SAQL case statement to number your sales stages, so charts sort them in the order your team sells."
lang: en
section: dataflows
number: 4
slug: how-to-add-a-computed-field
nav: "Add a computed field"
icon: calculator
permalink: /en/dataflows/how-to-add-a-computed-field/
video: "fiVVRLc58Yw"
start: 706
end: 889
moments:
  - at: 706
    label: "Choose where the node goes"
  - at: 750
    label: "Name the node and pick its source"
  - at: 764
    label: "What merge with source means"
  - at: 790
    label: "Write the stage order field"
  - at: 846
    label: "Test the SAQL before you paste it"
questions:
  - q: "What does Merge with source do in a computeExpression node?"
    a: "When it is on, the output has all the input fields plus the new ones. When it is off, only the new fields move on to the next node."
  - q: "Why put a case statement in the dataflow and not in the dashboard?"
    a: "It is calculated once when the data loads, and every lens and dashboard uses the same rule. In the dashboard it would run with each query and be copied in many places."
snippets:
  - title: "Number the sales stages"
    lang: saql
    code: |
      case
        when 'StageName' == "Qualification" then "1. Qualification"
        when 'StageName' == "Needs Analysis" then "2. Needs Analysis"
        when 'StageName' == "Negotiation/Review" then "3. Negotiation"
        when 'StageName' == "Closed Won" then "4. Won"
        when 'StageName' == "Closed Lost" then "5. Lost"
        else "Other"
      end
links:
  - title: "Salesforce Ben: dataflow transformations overview"
    url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
A computeExpression node works on one row at a time. Here it adds a number to each stage name, because charts sort text by letter and not by sales process.

1. Find the last node before the register node and remember its name. You need it in the next step.
2. Add a compute expression node and choose that node as the source.
3. Leave **Merge with source** on, or your original fields will disappear.
4. Add a field, set its type to Text and paste a `case` expression.
5. Save.

Place the node after every augment whose fields you use. A field from the account does not exist before the account is joined.

The box does not check your SAQL. A mistake shows up only when the dataflow runs. Try the expression in the SAQL editor of a lens first, then copy it over.

Always write an `else`, so a stage that is added next year still gets a value.
