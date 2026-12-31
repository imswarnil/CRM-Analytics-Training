# frozen_string_literal: true

require "json"
require "cgi"

# Lessons are posts: _posts/<lang>/<section>/. The front matter holds the facts
# and the body holds the notes. A section without a translation stays in English. This plugin links them into a course, adds the home and section
# pages in every language, and writes JSON-LD, search, sitemap and llms.txt.
module Course
  class Generator < Jekyll::Generator
    LANGUAGES = { "saql" => "SAQL", "json" => "JSON", "js" => "JavaScript", "text" => "Text" }.freeze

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
      @courses = {}
      [@default, *(@langs - [@default])].each { |l| @courses[l] = sections(l) }

      @langs.each { |lang| build(lang) }
      icons
      redirects
      sitemap
      llms
    end

    private

    # A section may be missing in a language, but a translated one must match English.
    def check(lang)
      t = @text[lang]
      en = @text[@default]
      wrong = %w[ui home].flat_map { |k| (en[k].keys - (t[k] || {}).keys).map { |x| "text #{k}.#{x}" } }
      @data["sections"].each { |s| wrong << "text sections.#{s["slug"]}" unless t.dig("sections", s["slug"], "title") }
      mine = posts(lang)
      ready = mine.keys.map { |k| k.split("/").first }.uniq
      english = posts(@default).select { |k, _| ready.include?(k.split("/").first) }
      (english.keys | mine.keys).each { |k| wrong << "post #{k}" unless english[k] == mine[k] }
      raise "#{lang} is missing or does not match #{@default}: #{wrong.join(", ")}" if wrong.any?
    end

    # What must be the same in every language.
    def posts(lang)
      (@posts[lang] || []).to_h do |d|
        m = d.data
        ["#{m["section"]}/#{m["slug"]}", [m.values_at("number", "icon", "video", "start", "end"), m["moments"].map { |x| x["at"] }, m["questions"].size]]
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
        docs = (@posts[lang] || []).select { |d| d.data["section"] == s["slug"] }.sort_by { |d| d.data["number"] }
        lessons = docs.map do |doc|
          m = doc.data
          count += 1
          {
            "slug" => m["slug"], "number" => m["number"], "position" => count, "url" => "#{path}#{m["slug"]}/",
            "title" => m["title"], "nav" => m["nav"] || m["title"], "description" => m["description"], "video" => m["video"],
            "start" => m["start"], "end" => m["end"], "from" => m["start"].floor, "to" => m["end"].ceil,
            "seconds" => length(m), "time" => clock(length(m)),
            "uploaded" => doc.date.strftime("%F"), "section" => words["title"],
            "icon" => m["icon"], "label" => "#{i + 1}.#{m["number"]}", "questions" => m["questions"],
            "key" => "#{s["slug"]}/#{m["slug"]}", "lang" => lang,
            "by" => s["videos"].find { |v| v["id"] == m["video"] }.fetch("by", @site.config["presenter"]),
            "dubs" => (s["videos"].find { |v| v["id"] == m["video"] }["dubs"] || []).map { |x| @text[x]["name"] }.join(", "), "snippets" => m["snippets"], "links" => m["links"], "doc" => doc,
            "moments" => moments(m)
          }
        end
        # Not translated yet: the English lessons take the place.
        english = lang != @default && lessons.empty? ? @courses[@default][i]["lessons"] : []
        if english.any?
          path = "/#{@default}/#{s["slug"]}/"
          lessons = english.map { |l| l.merge("position" => count += 1) }
        end
        total = s["videos"].sum { |v| v["seconds"] }
        {
          "slug" => s["slug"], "number" => i + 1, "icon" => s["icon"], "url" => path, "title" => words["title"],
          "description" => words["description"], "lessons" => lessons, "open" => lessons.any?, "own" => docs.any?,
          "minutes" => (total / 60.0).round,
          "videos" => s["videos"].map do |v|
            v.merge("time" => clock(v["seconds"]), "url" => "https://www.youtube.com/watch?v=#{v["id"]}")
          end
        }
      end
    end

    # In whole seconds. The cuts are in tenths, so that they fall between two sentences.
    def length(post)
      (post["end"] - post["start"]).floor
    end

    # Key moments, with where each one stops, in seconds from the start of the lesson.
    def moments(post)
      list = post["moments"].map { |x| [[(x["at"] - post["start"]).round, 0].max, x["label"]] }
      list.each_with_index.map do |(at, label), i|
        stop = list[i + 1] ? list[i + 1][0] : length(post)
        { "at" => at, "end" => stop, "seconds" => stop - at, "time" => clock(at), "until" => clock(stop), "length" => clock(stop - at), "label" => label }
      end
    end

    def build(lang)
      t = @text[lang]
      list = @courses[lang]
      lessons = list.flat_map { |s| s["lessons"] }
      base = {
        "lang" => lang, "t" => t["ui"], "text_dir" => t["dir"], "locale" => t["locale"], "home_url" => home_url(lang),
        "course_lessons" => lessons.size, "home" => t["home"], "academy_url" => "/#{lang}/academy/"
      }
      tracks = @data["tracks"].map do |tr|
        { "title" => t["home"]["tracks"][tr["id"]], "id" => tr["id"],
          "sections" => list.select { |s| s["number"].between?(tr["from"], tr["to"]) } }
      end

      base["tracks"] = tracks

      page("/#{lang}/academy/", base.merge(
        "layout" => "academy", "title" => "#{t["home"]["academy_title"]} | #{t["ui"]["site"]}", "description" => t["home"]["academy_text"],
        "noindex" => true, "alternates" => alternates { |l| "/#{l}/academy/" }
      ))

      page(home_url(lang), base.merge(
        "layout" => "home", "title" => t["home"]["title"], "description" => t["home"]["description"], "sections" => list, "first" => lessons.first,
        "alternates" => alternates { |l| home_url(l) }, "jsonld" => home_ld(lang, list, lessons)
      ))

      open_sections = list.select { |s| s["open"] }
      open_sections.each_with_index do |s, i|
        next unless s["own"]

        page(s["url"], base.merge(
          "layout" => "section", "title" => title(s["title"], t), "description" => s["description"],
          "section" => s, "next_section" => open_sections[i + 1],
          "alternates" => alternates(s) { |l| "/#{l}/#{s["slug"]}/" }, "jsonld" => section_ld(lang, s),
          "image" => thumb(s["lessons"][0])
        ))
      end

      lessons.each_with_index do |l, i|
        next unless l["lang"] == lang

        s = list.find { |x| x["lessons"].any? { |y| y.equal?(l) } }
        doc = l["doc"]
        doc.data.merge!(base.merge(
          "layout" => "lesson", "title" => title(l["title"], t), "description" => l["description"],
          "lesson" => l, "section" => s,
          "previous_lesson" => i.positive? ? lessons[i - 1] : nil, "next_lesson" => lessons[i + 1],
          "alternates" => alternates(s) { |x| "/#{x}/#{s["slug"]}/#{l["slug"]}/" },
          "jsonld" => lesson_ld(lang, s, l), "image" => thumb(l)
        ))
      end

      index = lessons.map { |l| { t: l["title"], d: l["description"], s: l["section"], m: l["time"], u: l["url"] } }
      index += list.map do |s|
        url = s["open"] ? s["url"] : s["videos"][0]["url"]
        { t: s["title"], d: s["description"].to_s, s: "#{t["ui"]["section"]} #{s["number"]}", m: "", u: url }
      end
      raw("/assets/search/#{lang}.json", JSON.generate(index))
    end

    # The site name only where a search result still shows the whole title.
    def title(text, t)
      text.include?("CRM Analytics") ? text : "#{text} | #{t["ui"]["site"]}"
    end

    # The language menu. A page that a language does not have leads to its home page.
    def alternates(section = nil)
      @langs.map do |l|
        same = section.nil? || translated?(l, section)
        { "lang" => l, "name" => @text[l]["name"], "glyph" => @text[l]["glyph"], "same" => same, "url" => same ? yield(l) : home_url(l) }
      end
    end

    def translated?(lang, section)
      @courses[lang][section["number"] - 1]["own"]
    end

    def page(url, data)
      add(url.end_with?("/") ? "#{url}index.html" : url, "", data.merge("permalink" => url))
    end

    def raw(url, content, data = {})
      add(url, content, { "layout" => nil, "permalink" => url, "render_with_liquid" => false }.merge(data))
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
        "duration" => iso(l["seconds"]), "thumbnailUrl" => [@root + thumb(l), "https://i.ytimg.com/vi/#{l["video"]}/maxresdefault.jpg"],
        "embedUrl" => "https://www.youtube.com/embed/#{l["video"]}?start=#{l["from"]}&end=#{l["to"]}",
        "url" => @root + l["url"], "isAccessibleForFree" => true, "author" => (l["by"].to_s.empty? ? channel : teacher(l["by"])), "publisher" => channel,
        "hasPart" => l["moments"].map do |m|
          { "@type" => "Clip", "name" => m["label"], "startOffset" => m["at"], "endOffset" => m["end"],
            "url" => "#{@root}#{l["url"]}?t=#{m["at"]}" }
        end
      }
    end

    # Drawn by bin/thumbnails.
    def thumb(l)
      "/assets/img/lessons/#{l["key"]}.jpg"
    end

    # Google's "Education Q&A": one flashcard per question.
    def quiz(lang, l)
      { "@type" => "Quiz", "name" => "#{@text[lang]["ui"]["interview"]}: #{l["title"]}", "inLanguage" => lang,
        "about" => { "@type" => "Thing", "name" => "Salesforce CRM Analytics" }, "educationalLevel" => "beginner",
        "hasPart" => l["questions"].map do |x|
          { "@type" => "Question", "eduQuestionType" => "Flashcard", "text" => x["q"], "acceptedAnswer" => { "@type" => "Answer", "text" => x["a"] } }
        end }
    end

    # Who runs this site, as an organization with a founder.
    def academy
      { "@type" => "Organization", "@id" => "#{@root}/#organization", "name" => @site.config["title"], "url" => "#{@root}/",
        "logo" => "#{@root}/assets/img/apple-touch-icon.png", "sameAs" => [@site.config["github"]], "founder" => person }
    end

    def teacher(name)
      { "@type" => "Person", "name" => name, "description" => "Presenter at #{@site.config["channel"]["name"]}", "url" => @site.config["channel"]["url"] }
    end

    def lesson_part(t, l, full = false)
      { "@type" => "LearningResource", "learningResourceType" => "Video lesson", "name" => "#{t["ui"]["lesson"]} #{l["label"]}: #{l["title"]}",
        "description" => (l["description"] if full), "position" => l["number"], "url" => @root + l["url"], "timeRequired" => iso(l["seconds"]) }.compact
    end

    def syllabus(t, s, full = false)
      { "@type" => "Syllabus", "@id" => "#{@root}#{s["url"]}#syllabus", "name" => "#{t["ui"]["section"]} #{s["number"]}: #{s["title"]}", "description" => s["description"],
        "position" => s["number"], "url" => @root + s["url"], "timeRequired" => iso(s["lessons"].sum { |l| l["seconds"] }),
        "hasPart" => s["lessons"].map { |l| lesson_part(t, l, full) } }
    end

    def course(lang)
      t = @text[lang]
      { "@type" => "Course", "@id" => "#{@root}#{home_url(lang)}#course", "name" => t["home"]["h1"], "url" => @root + home_url(lang),
        "description" => t["home"]["description"], "provider" => academy.slice("@type", "@id", "name", "url") }
    end

    def home_ld(lang, list, lessons)
      t = @text[lang]
      ready = list.select { |s| s["open"] }
      seconds = lessons.sum { |l| l["seconds"] }
      graph(
        { "@type" => "WebSite", "@id" => "#{@root}/#website", "name" => t["ui"]["site"], "url" => "#{@root}/",
          "inLanguage" => @langs, "publisher" => { "@id" => "#{@root}/#organization" } },
        academy,
        course(lang).merge(
          "inLanguage" => lang, "availableLanguage" => @langs, "isAccessibleForFree" => true, "image" => "#{@root}/assets/img/og.png",
          "educationalLevel" => "Beginner to Intermediate", "about" => ["Salesforce CRM Analytics", "Tableau CRM", "Einstein Analytics"],
          "teaches" => list.map { |s| s["title"] },
          "offers" => { "@type" => "Offer", "category" => "Free", "price" => "0", "priceCurrency" => "USD",
                        "availability" => "https://schema.org/InStock", "url" => @root + home_url(lang) },
          "hasCourseInstance" => { "@type" => "CourseInstance", "courseMode" => "Online", "courseWorkload" => iso((seconds / 1800.0).round * 1800),
                                   "instructor" => teacher(@site.config["presenter"]) },
          "syllabusSections" => ready.map { |s| syllabus(t, s) }
        ),
        { "@type" => "FAQPage", "inLanguage" => lang, "mainEntity" => t["home"]["faq"].map do |f|
          { "@type" => "Question", "name" => f["q"], "acceptedAnswer" => { "@type" => "Answer", "text" => f["a"] } }
        end }
      )
    end

    def section_ld(lang, s)
      t = @text[lang]
      graph(
        syllabus(t, s, true).merge("inLanguage" => lang, "isAccessibleForFree" => true, "isPartOf" => course(lang)),
        crumbs([t["ui"]["home"], home_url(lang)], [s["title"], s["url"]])
      )
    end

    def lesson_ld(lang, s, l)
      t = @text[lang]
      url = @root + l["url"]
      graph(
        { "@type" => %w[WebPage LearningResource], "@id" => url, "url" => url, "name" => l["title"],
          "description" => l["description"], "abstract" => plain(l["doc"].content), "inLanguage" => lang, "learningResourceType" => "Video lesson",
          "educationalLevel" => "Beginner", "timeRequired" => iso(l["seconds"]), "position" => l["number"], "isAccessibleForFree" => true, "teaches" => l["title"],
          "isPartOf" => [course(lang), { "@type" => "Syllabus", "@id" => "#{@root}#{s["url"]}#syllabus", "name" => s["title"], "url" => @root + s["url"] }],
          "video" => { "@id" => "#{url}#video" }, "mainEntity" => { "@id" => "#{url}#video" } },
        video(lang, l),
        quiz(lang, l),
        *(l["snippets"] || []).map do |x|
          { "@type" => "SoftwareSourceCode", "name" => x["title"], "programmingLanguage" => LANGUAGES[x["lang"]], "text" => x["code"], "isPartOf" => { "@id" => url } }
        end,
        crumbs([t["ui"]["home"], home_url(lang)], [s["title"], s["url"]], [l["title"], l["url"]])
      )
    end

    # The notes without Markdown.
    def plain(text)
      text.gsub(/^```.*?^```/m, "").gsub(/\[([^\]]+)\]\([^)]+\)/, '\1').gsub(/^\s*(?:[-*]|\d+\.|\#+|>)\s+/, "").gsub(/\*\*|`/, "").gsub(/\s+/, " ").strip
    end

    # --- Other files --------------------------------------------------------

    # One file with every icon in _icons, so a page only names the ones it shows.
    def icons
      list = Dir[File.join(@site.source, "_icons", "*.svg")].sort.map do |f|
        %(<symbol id="#{File.basename(f, ".svg")}" viewBox="0 0 24 24">#{File.read(f)}</symbol>)
      end
      raw("/assets/icons.svg", %(<svg xmlns="http://www.w3.org/2000/svg">#{list.join}</svg>))
    end

    # /en/ is the home page, /<section>/ is the English section, and old lesson
    # addresses lead to the new ones.
    def redirects
      to = { "/#{@default}/" => "/" }
      @courses[@default].each { |s| to["/#{s["slug"]}/"] = s["url"] if s["open"] }
      @site.data["moved"].each do |from, now|
        number = @data["sections"].index { |s| s["slug"] == now.split("/").first } + 1
        # Only the first two sections had other languages when the addresses changed.
        (number < 3 ? @langs : [@default]).each { |l| to["/#{l}/#{from}/"] = "/#{l}/#{now}/" if translated?(l, { "number" => number }) }
        to["/#{from}/"] ||= "/#{@default}/#{now}/" unless from.include?("/")
      end
      to.each { |from, target| page(from, "layout" => "redirect", "to" => target) }
    end

    def sitemap
      e = ->(s) { CGI.escapeHTML(s) }
      sets = [[->(l) { home_url(l) }, nil, nil]]
      languages = ->(s) { s ? @langs.select { |l| translated?(l, s) } : @langs }
      @courses[@default].select { |s| s["open"] }.each do |s|
        sets << [->(l) { "/#{l}/#{s["slug"]}/" }, nil, s]
        s["lessons"].each { |x| sets << [->(l) { "/#{l}/#{s["slug"]}/#{x["slug"]}/" }, x["slug"], s] }
      end
      urls = sets.flat_map do |path, slug, section|
        mine = languages.(section)
        links = mine.map { |l| %(<xhtml:link rel="alternate" hreflang="#{l}" href="#{@root}#{path.(l)}"/>) }
        links << %(<xhtml:link rel="alternate" hreflang="x-default" href="#{@root}#{path.(@default)}"/>)
        links = [] if mine.one?
        mine.map do |lang|
          l = slug && @courses[lang][section["number"] - 1]["lessons"].find { |x| x["slug"] == slug }
          vid = l && "<video:video><video:thumbnail_loc>#{@root}#{thumb(l)}</video:thumbnail_loc>" \
                     "<video:title>#{e.(l["title"])}</video:title><video:description>#{e.(l["description"])}</video:description>" \
                     "<video:player_loc>https://www.youtube.com/embed/#{l["video"]}?start=#{l["from"]}&amp;end=#{l["to"]}</video:player_loc>" \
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
          "Video: https://www.youtube.com/watch?v=#{l["video"]}&t=#{l["from"]}s (#{l["time"]})\nKey moments:\n" +
            l["moments"].map { |m| "- #{m["time"]} #{m["label"]}" }.join("\n") +
            "\n\n#{l["doc"].content.strip}" +
            (l["snippets"] || []).map { |x| "\n\n#{x["title"]}:\n\n```#{x["lang"]}\n#{x["code"].strip}\n```" }.join +
            "\n\n#{t["ui"]["interview"]}:\n\n" + l["questions"].map { |x| "Q: #{x["q"]}\nA: #{x["a"]}" }.join("\n\n") + "\n"
        end.join
      end
      raw("/llms-full.txt", "#{head}#{faq}#{full.join}")
    end
  end
end
