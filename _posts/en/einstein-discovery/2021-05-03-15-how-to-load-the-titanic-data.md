---
title: "Titanic exercise: load the CSV and check the data"
nav: "Load the Titanic data"
description: "Load the Titanic CSV into CRM Analytics, set the right field types, and check that both outcomes have enough rows before you build a story."
lang: en
section: einstein-discovery
number: 15
slug: how-to-load-the-titanic-data
icon: ship
permalink: /en/einstein-discovery/how-to-load-the-titanic-data/
video: "ihmdSFf7-6Y"
start: 2
end: 350
moments:
  - at: 14
    label: "Get the Titanic file"
  - at: 43
    label: "Create a dataset from the CSV"
  - at: 100
    label: "The outcome as text"
  - at: 145
    label: "Numbers that are only labels"
  - at: 240
    label: "Explore before the story"
  - at: 268
    label: "Is the outcome balanced?"
questions:
  - q: "Why should a passenger class of 1, 2 or 3 be a dimension?"
    a: "It is a label. Adding classes together or taking their average means nothing. The same is true for postal codes."
  - q: "What is an unbalanced dataset, and why is it a problem?"
    a: "One outcome is very rare, for example 10 of 887 rows. The model has little to learn from, and it can look accurate by always predicting the common result."
links:
  - title: "Stanford CS109: Titanic dataset with 887 passengers"
    url: https://web.stanford.edu/class/archive/cs/cs109/cs109.1166/problem12.html
---
This exercise uses a public list of Titanic passengers. The question: who was more likely to survive?

1. In Analytics Studio, create a dataset and choose the CSV file.
2. Look at **Survived**. In the raw file it is 0 or 1. Change it to No and Yes in the CSV first, so it is read as text with two values.
3. Make **Pclass** a dimension. The numbers 1, 2 and 3 are names of classes.
4. Keep the number of relatives and the fare as measures.
5. Upload the file.

The video also makes age a dimension. You can leave it as a number too, and then Einstein Discovery puts the ages into ranges.

Next, explore the dataset before you build anything. Group by Survived: 545 passengers died and 342 lived, so both results have enough rows. Also check gender and class.

The common mistake is to trust the field types that the upload suggests. It sees digits and makes a measure, even for a postal code.
