---
title: "Download data to Excel or CSV"
description: "Download a widget as an image, Excel or CSV file, get every column with a values table, and raise its 100-row limit without slowing the dashboard."
lang: en
section: share-dashboards
number: 3
slug: how-to-download-data-to-excel
nav: "Download data"
icon: download
permalink: /en/share-dashboards/how-to-download-data-to-excel/
video: "O3VOuWrCsIY"
start: 330
end: 601
moments:
  - at: 330
    label: "Image, Excel or CSV from one widget"
  - at: 363
    label: "Why a chart gives only two columns"
  - at: 400
    label: "The 100-row limit, and raising it"
  - at: 455
    label: "Put big downloads on their own dashboard"
  - at: 507
    label: "Going above 10,000 rows"
  - at: 588
    label: "The permission you need"
questions:
  - q: "A user exports a chart and gets only two columns. What do you tell them?"
    a: "The export holds what the query returns, so a chart grouped by name with one amount gives two columns. Use a values table to get row-level data with all the fields."
  - q: "Users cannot see the option to download data. What do you check?"
    a: "Check that their permission set includes the Download CRM Analytics Data permission. Then check that widget actions are not hidden on that widget."
  - q: "Why not raise the row limit on the table of your main dashboard?"
    a: "The larger query runs for everybody who opens the dashboard. Put the export table on its own dashboard, so only the people who need the file wait for it."
snippets:
  - title: "Row-level query with a higher limit"
    lang: saql
    code: |
      q = load "Opportunities";
      q = foreach q generate 'Name' as 'Name', 'StageName' as 'StageName', 'Amount' as 'Amount';
      q = order q by 'Amount' desc;
      q = limit q 10000;
---
Open the menu on a widget and choose **Share** to download only that widget, as an image, an Excel file or a CSV.

The file contains what the widget's query returns. A chart grouped by opportunity name gives a name and an amount, nothing more. For full detail, download from a **values table**, which shows rows without grouping.

A values table returns 100 rows by default, because nobody scrolls further on a dashboard. You can raise the query limit to 10,000 in the editor. A higher limit can be set in the query itself, but your browser then has to build the file. With a wide table it may run for many minutes and fail. Test it, or split the export by division or year.

Do not put a big export table on the dashboard everyone uses, because it slows down each visit. Make a separate dashboard called something like Download Data.

Users also need the permission to download data, given in a permission set.
