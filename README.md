<p align="center"><img src="assets/img/icon.svg" width="72" alt=""></p>
<h1 align="center">CRM Analytics Training</h1>
<p align="center">Free Salesforce CRM Analytics training in short video lessons.<br>
<a href="https://crm-analytics-training.imswarnil.com"><b>crm-analytics-training.imswarnil.com</b></a></p>

<p align="center">
<a href="https://github.com/imswarnil/CRM-Analytics-Training/actions/workflows/pages.yml"><img src="https://github.com/imswarnil/CRM-Analytics-Training/actions/workflows/pages.yml/badge.svg" alt="Build and publish"></a>
</p>

![A lesson: the video, its key moments and the list of lessons](.github/images/lesson.png)

Learn CRM Analytics (CRMA), the product that used to be called Tableau CRM and Einstein Analytics.
The course follows a [54-video YouTube playlist](https://www.youtube.com/playlist?list=PLjJeA2SstEtKn5baTEiZ1Lo7er2cOk61z)
and cuts each long video into lessons of a few minutes, one question per lesson.

- **34 sections** in learning order, from first terms to Einstein Discovery
- **10 languages:** English, 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia
- **Interview questions** with short answers for every lesson
- **A player for lessons:** key moments, speed, wide view, automatic next lesson, progress kept in your browser
- **Works offline:** installable, with pages saved for later (videos need a connection)
- **No account**

## Status

| Section | Lessons |
| --- | --- |
| 1. CRM Analytics basics | 10 |
| 2. CRM Analytics setup | 8 |
| 3 to 34 | Listed on the home page with their YouTube videos |

## Credits

The videos are by [Salesforce Releases](https://www.youtube.com/@SalesforceReleases) on YouTube, presented by Ziad Fayad.
They play from YouTube and are not copied here. This project is not affiliated with Salesforce.

## Run it

You need Ruby 3.4.

```bash
bundle install
bundle exec jekyll serve
```

## How it is built

[Jekyll](https://jekyllrb.com) with Sass, one small script and no framework. GitHub Actions builds it and GitHub Pages serves it.

| Path | What |
| --- | --- |
| `_posts/<language>/<section>/` | The lessons. Everything is in the front matter |
| `_data/course.yml` | The 34 sections and their videos |
| `_data/text/<language>.yml` | Interface, home page and section titles |
| `_data/ads.yml` | Ad units |
| `_plugins/course.rb` | Home and section pages, JSON-LD, search, sitemap, `llms.txt` |
| `_icons/` | [Lucide](https://lucide.dev) icons, built into one file |
| `bin/thumbnails` | Draws the lesson pictures for search and link previews (needs `rsvg-convert` and the Figtree font) |
| `_layouts`, `_includes`, `_sass`, `assets` | The pages |
| `bin/translate` | Drafts missing translations with [LibreTranslate](https://libretranslate.com) |

### Add a lesson

Create a post in `_posts/en/<section>/`. Times are seconds in the video.

```yaml
---
title: What is Salesforce CRM Analytics?
description: One or two sentences that answer the question. Shown on the page and in search results.
lang: en
section: crm-analytics-basics
number: 2
slug: what-is-crm-analytics
icon: lightbulb
permalink: /en/crm-analytics-basics/what-is-crm-analytics/
video: aPwndqsmaGk
start: 306
end: 515
moments:
  - at: 311
    label: What the product is for
questions:
  - q: How is CRM Analytics different from Salesforce reports?
    a: Reports query live records. CRM Analytics works on datasets.
---
```

`icon` names a file in `_icons/`. Run `bin/thumbnails` to draw the picture. A section opens as soon as it has a lesson.
Every language must have the same lessons, or the build stops and names what is missing. To draft the others:

```bash
LIBRETRANSLATE_URL=http://localhost:5000 bin/translate zh hi es ar fr bn pt ru id
```

A machine writes those drafts, so read them before you publish.

## Go further

[CRM Analytics Academy](https://crmanalytics.imswarnil.com) is planned as the next step, with advanced, hands-on projects. Until then its address leads here.

## Licence

[MIT](LICENSE) for the code and lesson texts. The Lucide icons are under the ISC licence. The videos belong to their creators.
