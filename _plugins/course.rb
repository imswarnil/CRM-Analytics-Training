# frozen_string_literal: true

require "json"
require "cgi"

# Lessons are posts: _posts/<lang>/<section>/. Their front matter holds
# everything. This plugin links them into a course, adds the home and section
# pages in every language, and writes JSON-LD, search, sitemap and llms.txt.
module Course
  class Generator < Jekyll::Generator
    safe true
    priority :high

    def generate(site)
      @site = site
      @root = site.config["url"]
      @data = site.data["course"]
      @default = site.config["default_language"]
      @langs = site.config["languages"]
      @text = @langs.to_h { |l| [l, site.data["text"][l] || raise("Missing _data/text/#{l}.yml")] }
      @posts = site.posts.docs.group_by { |d| d.data["lang"] }
      @langs.each { |l| check(l) }
      @courses = @langs.to_h { |l| [l, sections(l)] }

      @langs.each { |lang| build(lang) }
      redirects
      sitemap
      llms
    end

    private

    # A build with a missing or different translation stops here, not on the live site.
    def check(lang)
      t = @text[lang]
      en = @text[@default]
      wrong = %w[ui home].flat_map { |k| (en[k].keys - (t[k] || {}).keys).map { |x| "text #{k}.#{x}" } }
      @data["sections"].each { |s| wrong << "text sections.#{s["slug"]}" unless t.dig("sections", s["slug"], "title") }
      mine = posts(lang)
      (posts(@default).keys | mine.keys).each { |k| wrong << "post #{k}" unless posts(@default)[k] == mine[k] }
      raise "#{lang} is missing or does not match #{@default}: #{wrong.join(", ")}" if wrong.any?
    end

    # What must be the same in every language.
    def posts(lang)
      (@posts[lang] || []).to_h do |d|
        m = d.data
        ["#{m["section"]}/#{m["slug"]}", [m.values_at("number", "video", "start", "end"), m["moments"].map { |x| x["at"] }]]
      end
    end

    def home_url(lang)
      lang == @default ? "/" : "/#{lang}/"
    end

    def clock(sec)
      format("%d:%02d", sec / 60, sec % 60)
    end

    def iso(sec)
      h, rest = sec.divmod(3600)
      m, s = rest.divmod(60)
      "PT#{"#{h}H" if h.positive?}#{"#{m}M" if m.positive?}#{"#{s}S" if s.positive?}"
    end

    def sections(lang)
      t = @text[lang]
      count = 0
      @data["sections"].each_with_index.map do |s, i|
        words = t["sections"][s["slug"]]
        path = "/#{lang}/#{s["slug"]}/"
        docs = @posts[lang].select { |d| d.data["section"] == s["slug"] }.sort_by { |d| d.data["number"] }
        lessons = docs.map do |doc|
          m = doc.data
          count += 1
          {
            "slug" => m["slug"], "number" => m["number"], "position" => count, "url" => "#{path}#{m["slug"]}/",
            "title" => m["title"], "description" => m["description"], "video" => m["video"],
            "start" => m["start"], "end" => m["end"], "seconds" => m["end"] - m["start"], "time" => clock(m["end"] - m["start"]),
            "uploaded" => doc.date.strftime("%F"), "section" => words["title"],
            "moments" => m["moments"].map { |x| { "at" => x["at"] - m["start"], "time" => clock(x["at"] - m["start"]), "label" => x["label"] } }
          }
        end
        total = s["videos"].sum { |v| v["seconds"] }
        {
          "slug" => s["slug"], "number" => i + 1, "url" => path, "title" => words["title"],
          "description" => words["description"], "lessons" => lessons, "open" => lessons.any?,
          "minutes" => (total / 60.0).round,
          "videos" => s["videos"].map do |v|
            v.merge("time" => clock(v["seconds"]), "url" => "https://www.youtube.com/watch?v=#{v["id"]}")
          end
        }
      end
    end

    def build(lang)
      t = @text[lang]
      list = @courses[lang]
      lessons = list.flat_map { |s| s["lessons"] }
      base = {
        "lang" => lang, "t" => t["ui"], "text_dir" => t["dir"], "locale" => t["locale"], "home_url" => home_url(lang),
        "course_lessons" => lessons.size
      }
      tracks = @data["tracks"].map do |tr|
        { "title" => t["home"]["tracks"][tr["id"]], "id" => tr["id"],
          "sections" => list.select { |s| s["number"].between?(tr["from"], tr["to"]) } }
      end

      page(home_url(lang), base.merge(
        "layout" => "home", "title" => t["home"]["title"], "description" => t["home"]["description"],
        "home" => t["home"], "tracks" => tracks, "sections" => list, "first" => lessons.first,
        "alternates" => alternates { |l| home_url(l) }, "jsonld" => home_ld(lang, list, lessons)
      ))

      open_sections = list.select { |s| s["open"] }
      open_sections.each_with_index do |s, i|
        page(s["url"], base.merge(
          "layout" => "section", "title" => "#{s["title"]} | #{t["ui"]["site"]}", "description" => s["description"],
          "section" => s, "next_section" => open_sections[i + 1], "home" => t["home"],
          "alternates" => alternates { |l| "/#{l}/#{s["slug"]}/" }, "jsonld" => section_ld(lang, s),
          "video_image" => s["videos"][0]["id"]
        ))
      end

      lessons.each_with_index do |l, i|
        s = list.find { |x| x["lessons"].include?(l) }
        doc = @posts[lang].find { |d| d.data["section"] == s["slug"] && d.data["slug"] == l["slug"] }
        doc.data.merge!(base.merge(
          "layout" => "lesson", "title" => "#{l["title"]} | #{t["ui"]["site"]}", "description" => l["description"],
          "lesson" => l, "section" => s, "open_sections" => open_sections, "home" => t["home"],
          "previous_lesson" => i.positive? ? lessons[i - 1] : nil, "next_lesson" => lessons[i + 1],
          "alternates" => alternates { |x| "/#{x}/#{s["slug"]}/#{l["slug"]}/" },
          "jsonld" => lesson_ld(lang, s, l), "video_image" => l["video"]
        ))
      end

      index = lessons.map { |l| { t: l["title"], d: l["description"], s: l["section"], m: l["time"], u: l["url"] } }
      index += list.map do |s|
        url = s["open"] ? s["url"] : s["videos"][0]["url"]
        { t: s["title"], d: s["description"].to_s, s: "#{t["ui"]["section"]} #{s["number"]}", m: "", u: url }
      end
      raw("/assets/search/#{lang}.json", JSON.generate(index))
    end

    def alternates
      @langs.map { |l| { "lang" => l, "name" => @text[l]["name"], "dir" => @text[l]["dir"], "url" => yield(l) } }
    end

    def page(url, data)
      add(url.end_with?("/") ? "#{url}index.html" : url, "", data.merge("permalink" => url))
    end

    def raw(url, content, data = {})
      add(url, content, { "layout" => nil, "permalink" => url }.merge(data))
    end

    def add(path, content, data)
      dir, name = File.split(path)
      pg = Jekyll::PageWithoutAFile.new(@site, @site.source, dir, name)
      pg.content = content
      pg.data.merge!(data)
      @site.pages << pg
    end

    # --- JSON-LD ------------------------------------------------------------

    def graph(*nodes)
      # "</" would close the script tag early.
      JSON.generate({ "@context" => "https://schema.org", "@graph" => nodes }).gsub("</", "<\\/")
    end

    def person
      a = @site.config["author"]
      { "@type" => "Person", "@id" => "#{@root}/#author", "name" => a["name"], "url" => a["url"] }
    end

    def channel
      c = @site.config["channel"]
      { "@type" => "Organization", "name" => c["name"], "url" => c["url"] }
    end

    def crumbs(*items)
      { "@type" => "BreadcrumbList", "itemListElement" => items.each_with_index.map do |(name, url), i|
        { "@type" => "ListItem", "position" => i + 1, "name" => name, "item" => @root + url }
      end }
    end

    def video(lang, l)
      {
        "@type" => "VideoObject", "@id" => "#{@root}#{l["url"]}#video", "name" => l["title"],
        "description" => l["description"], "inLanguage" => "en", "uploadDate" => "#{l["uploaded"]}T00:00:00Z",
        "duration" => iso(l["seconds"]), "thumbnailUrl" => ["https://i.ytimg.com/vi/#{l["video"]}/maxresdefault.jpg"],
        "embedUrl" => "https://www.youtube.com/embed/#{l["video"]}?start=#{l["start"]}&end=#{l["end"]}",
        "url" => @root + l["url"], "isAccessibleForFree" => true, "creator" => channel,
        "hasPart" => l["moments"].each_with_index.map do |m, i|
          stop = l["moments"][i + 1] ? l["moments"][i + 1]["at"] : l["seconds"]
          { "@type" => "Clip", "name" => m["label"], "startOffset" => m["at"], "endOffset" => stop,
            "url" => "#{@root}#{l["url"]}?t=#{m["at"]}" }
        end
      }
    end

    def item_list(lessons)
      { "@type" => "ItemList", "numberOfItems" => lessons.size, "itemListElement" => lessons.each_with_index.map do |l, i|
        { "@type" => "ListItem", "position" => i + 1, "name" => l["title"], "url" => @root + l["url"] }
      end }
    end

    def home_ld(lang, list, lessons)
      t = @text[lang]
      seconds = list.sum { |s| s["videos"].sum { |v| v["seconds"] } }
      url = @root + home_url(lang)
      graph(
        { "@type" => "WebSite", "@id" => "#{@root}/#website", "name" => t["ui"]["site"], "url" => "#{@root}/",
          "inLanguage" => @langs, "publisher" => { "@id" => "#{@root}/#author" } },
        person,
        { "@type" => "Course", "@id" => "#{url}#course", "name" => t["home"]["h1"], "url" => url,
          "description" => t["home"]["description"], "inLanguage" => lang, "isAccessibleForFree" => true,
          "provider" => { "@id" => "#{@root}/#author" }, "image" => "#{@root}/assets/img/og.png",
          "about" => ["Salesforce CRM Analytics", "Tableau CRM", "Einstein Analytics"],
          "teaches" => list.map { |s| s["title"] }, "availableLanguage" => @langs,
          "offers" => { "@type" => "Offer", "category" => "Free", "price" => 0, "priceCurrency" => "USD" },
          "hasCourseInstance" => { "@type" => "CourseInstance", "courseMode" => "Online", "courseWorkload" => iso((seconds / 3600.0).round * 3600) },
          "hasPart" => list.select { |s| s["open"] }.map { |s| { "@type" => "LearningResource", "name" => s["title"], "url" => @root + s["url"] } } },
        item_list(lessons),
        { "@type" => "FAQPage", "inLanguage" => lang, "mainEntity" => t["home"]["faq"].map do |f|
          { "@type" => "Question", "name" => f["q"], "acceptedAnswer" => { "@type" => "Answer", "text" => f["a"] } }
        end }
      )
    end

    def section_ld(lang, s)
      t = @text[lang]
      graph(
        { "@type" => "CollectionPage", "@id" => @root + s["url"], "url" => @root + s["url"], "name" => s["title"],
          "description" => s["description"], "inLanguage" => lang, "isPartOf" => { "@id" => "#{@root}/#website" },
          "mainEntity" => item_list(s["lessons"]) },
        crumbs([t["ui"]["home"], home_url(lang)], [s["title"], s["url"]])
      )
    end

    def lesson_ld(lang, s, l)
      t = @text[lang]
      url = @root + l["url"]
      graph(
        { "@type" => %w[WebPage LearningResource], "@id" => url, "url" => url, "name" => l["title"],
          "description" => l["description"], "inLanguage" => lang, "learningResourceType" => "Video lesson",
          "timeRequired" => iso(l["seconds"]), "isAccessibleForFree" => true, "teaches" => l["title"],
          "isPartOf" => { "@type" => "Course", "@id" => "#{@root}#{home_url(lang)}#course", "name" => t["home"]["h1"],
                          "description" => t["home"]["description"], "provider" => person },
          "mainEntity" => { "@id" => "#{url}#video" } },
        video(lang, l),
        crumbs([t["ui"]["home"], home_url(lang)], [s["title"], s["url"]], [l["title"], l["url"]])
      )
    end

    # --- Other files --------------------------------------------------------

    # /en/ is the home page, and /<section>/ is the English section.
    def redirects
      to = { "/#{@default}/" => "/" }
      @courses[@default].each { |s| to["/#{s["slug"]}/"] = s["url"] if s["open"] }
      to.each { |from, target| page(from, "layout" => "redirect", "to" => target) }
    end

    def sitemap
      e = ->(s) { CGI.escapeHTML(s) }
      sets = [[->(l) { home_url(l) }, nil, nil]]
      @courses[@default].select { |s| s["open"] }.each do |s|
        sets << [->(l) { "/#{l}/#{s["slug"]}/" }, nil, s]
        s["lessons"].each { |x| sets << [->(l) { "/#{l}/#{s["slug"]}/#{x["slug"]}/" }, x["slug"], s] }
      end
      urls = sets.flat_map do |path, slug, _|
        links = @langs.map { |l| %(<xhtml:link rel="alternate" hreflang="#{l}" href="#{@root}#{path.(l)}"/>) }
        links << %(<xhtml:link rel="alternate" hreflang="x-default" href="#{@root}#{path.(@default)}"/>)
        @langs.map do |lang|
          l = slug && @courses[lang].flat_map { |s| s["lessons"] }.find { |x| x["slug"] == slug }
          vid = l && "<video:video><video:thumbnail_loc>https://i.ytimg.com/vi/#{l["video"]}/maxresdefault.jpg</video:thumbnail_loc>" \
                     "<video:title>#{e.(l["title"])}</video:title><video:description>#{e.(l["description"])}</video:description>" \
                     "<video:player_loc>https://www.youtube.com/embed/#{l["video"]}?start=#{l["start"]}&amp;end=#{l["end"]}</video:player_loc>" \
                     "<video:duration>#{l["seconds"]}</video:duration></video:video>"
          "<url><loc>#{@root}#{path.(lang)}</loc>#{links.join}#{vid}</url>"
        end
      end
      raw("/sitemap.xml", %(<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" ) +
        %(xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n#{urls.join("\n")}\n</urlset>\n))
    end

    def llms
      t = @text[@default]
      list = @courses[@default]
      c = @site.config["channel"]
      head = "# #{t["ui"]["site"]}\n\n> #{t["home"]["description"]}\n\n" \
             "Videos: #{c["name"]} on YouTube (#{c["url"]}), presented by #{@site.config["presenter"]}. #{t["ui"]["recorded"]}\n" \
             "Languages: #{@langs.map { |l| "#{@text[l]["name"]} (#{@root}#{home_url(l)})" }.join(", ")}\n"
      short = list.map do |s|
        if s["open"]
          "\n## #{s["number"]}. #{s["title"]}\n\n" + s["lessons"].map { |l| "- [#{l["title"]}](#{@root}#{l["url"]}): #{l["description"]}" }.join("\n") + "\n"
        else
          "\n## #{s["number"]}. #{s["title"]}\n\n" + s["videos"].map { |v| "- [Video, #{v["time"]}](#{v["url"]})" }.join("\n") + "\n"
        end
      end
      faq = "\n## #{t["ui"]["faq"]}\n\n" + t["home"]["faq"].map { |f| "### #{f["q"]}\n\n#{f["a"]}" }.join("\n\n") + "\n"
      raw("/llms.txt", "#{head}Full text: #{@root}/llms-full.txt\n#{short.join}")
      full = list.select { |s| s["open"] }.map do |s|
        "\n## #{s["number"]}. #{s["title"]}\n\n#{s["description"]}\n" + s["lessons"].map do |l|
          "\n### #{l["title"]}\n\n#{l["description"]}\n\nPage: #{@root}#{l["url"]}\n" \
          "Video: https://www.youtube.com/watch?v=#{l["video"]}&t=#{l["start"]}s (#{l["time"]})\nKey moments:\n" +
            l["moments"].map { |m| "- #{m["time"]} #{m["label"]}" }.join("\n") + "\n"
        end.join
      end
      raw("/llms-full.txt", "#{head}#{faq}#{full.join}")
    end
  end
end
