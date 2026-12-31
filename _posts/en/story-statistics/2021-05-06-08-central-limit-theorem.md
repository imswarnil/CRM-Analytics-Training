---
title: "The central limit theorem, and why more data helps"
nav: "Central limit theorem"
description: "Your data does not need a bell curve for a significance test. See why averages of samples form one, and why larger samples give safer answers."
lang: en
section: story-statistics
number: 8
slug: central-limit-theorem
icon: waves
permalink: /en/story-statistics/central-limit-theorem/
video: "HqbInfF2-18"
start: 999
end: 1192
moments:
  - at: 999
    label: "A common mistake about tests"
  - at: 1045
    label: "Averages of many samples"
  - at: 1086
    label: "5,000 samples make a bell curve"
  - at: 1098
    label: "Try it with two peaks"
  - at: 1151
    label: "Small and large samples"
questions:
  - q: "Must data be normally distributed before you can test a difference in averages?"
    a: "No. With a large enough sample, the average itself is close to normal, whatever the data looks like. Small samples with extreme values need more care."
  - q: "How much more data do you need to halve the uncertainty of an average?"
    a: "About four times as much. The standard error falls with the square root of the sample size."
---
Many people learn that statistical tests only work on data with a bell shape. Real data rarely has that shape, so it is good news that this is not true.

The central limit theorem is about averages. Take a sample, write down its average, and repeat many times. Those averages form a bell curve, even when the data does not.

The video shows it twice, with 5,000 samples each time:

1. **Flat data**, where every value is equally likely.
2. **Data with two peaks**, like a survey where only very happy and very angry customers answer.

Both give the same bell. That is why a story can test the average of a city without checking the shape of the data. The samples must be large enough, and very extreme values can still disturb the result.

Size matters in another way too. With small samples the bell is wide, so the true average could be almost anywhere in it. With bigger samples it gets narrow. This is the reason to give a story as many good rows as you can.
