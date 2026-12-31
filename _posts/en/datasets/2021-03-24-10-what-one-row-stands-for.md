---
title: "Dataset grain: what one row stands for"
nav: "What is grain?"
description: "Grain is what a single row in your dataset represents. Learn to choose it, keep it with lookups, and test it by comparing two counts."
lang: en
section: datasets
number: 10
slug: what-one-row-stands-for
icon: scan-search
permalink: /en/datasets/what-one-row-stands-for/
video: "y75FIZalPHU"
start: 97
end: 419
moments:
  - at: 97
    label: "What the dataset is about"
  - at: 164
    label: "One row, one opportunity"
  - at: 204
    label: "1,000 rows in, 1,000 rows out"
  - at: 286
    label: "Find the grain of an unknown dataset"
  - at: 350
    label: "Check it in a lens"
questions:
  - q: "What is the grain of a dataset?"
    a: "It is what one row represents, for example one opportunity or one opportunity product. It decides which counts and sums you can trust."
  - q: "You receive a dataset without documentation. How do you find its grain?"
    a: "Compare the row count with the unique count of the ID you suspect. If both are equal and no ID is empty, that ID is the grain. If there are more rows than IDs, rows repeat."
snippets:
  - title: "Compare rows with unique opportunity IDs"
    lang: saql
    code: |
      q = load "Opportunities";
      q = group q by all;
      q = foreach q generate count() as 'Rows', unique('Id') as 'Unique_Ids';
---
Grain answers one question: what is a single row here? In an opportunity dataset it is one opportunity. In a case dataset it is one case.

You set the grain when you choose the root object. Lookups keep it. If 1,000 opportunities go in and you look up their account and owner, 1,000 rows come out, only wider. Add the parent fields you will need for linking datasets later.

When someone hands you a dataset without notes, test it:

1. Open it in a lens and read the count of rows.
2. Change the measure to the unique count of the ID you suspect.
3. Compare the two numbers.

If both say 674, each row is a separate opportunity and the sum of amount is safe to report. If there are more rows than IDs, some opportunities appear more than once and the sum is too high.

Write the grain in the dataset's description. It is the first thing the next person will ask.
