---
title: 'Einstein Discovery terms: grain, binning, leakage and more'
nav: Key terms
description: 'The words you meet before you deploy a model: data prep, grain, binning, outliers, data leakage, collinearity and coefficients, in simple English.'
lang: en
section: deploy-predictions
number: 2
slug: what-the-common-terms-mean
icon: book-open
permalink: "/en/deploy-predictions/what-the-common-terms-mean/"
video: yS1hQtdjGr4
start: 220.9
end: 460.2
moments:
- at: 220
  label: Fields you prepare in the data
- at: 286
  label: A story and its variables
- at: 309
  label: Binning and the row level
- at: 348
  label: Outliers in deal size
- at: 397
  label: A field that gives the answer away
- at: 440
  label: What coefficients are
questions:
- q: Which mistakes should you rule out before you deploy a model?
  a: Wrong row level, fields that are filled in after the result, extreme values, and metrics nobody has checked. All of them are cheaper to fix before users see a score.
- q: What is data leakage?
  a: A field holds the answer, or is filled in only because the result happened, such as a churn reason. The model looks very good in training and fails on open records.
---
Learn these words before you deploy. They also help you check that the model is ready.

**Data prep.** You build the dataset with dataflows or recipes: formulas, flags and combined sources. It takes time, so plan for it.

**Variables.** The outcome is what you maximize or minimize. Input variables are dates, numbers and text categories.

**Binning.** Numbers are grouped into buckets. You can change the buckets.

**Grain.** What one row stands for. To predict churn, one row is one account. For deals, one row is one opportunity.

**Outliers.** Unusual values, such as a deal of 3 million when most are far below 1 million.

**Data leakage.** A field that gives the answer away, such as a churn reason. Remove it.

**Coefficients.** The positive or negative effect of each value on the outcome.

**K-fold validation.** The data is split into four parts to test the model. Look at the metrics before you accept it.
