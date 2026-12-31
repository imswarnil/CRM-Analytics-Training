/* Everything here is optional: without it the pages, links and videos still work. */
(() => {
  const $ = (s, el = document) => el.querySelector(s)
  const $$ = (s, el = document) => [...el.querySelectorAll(s)]
  const { lang, home } = document.body.dataset
  const root = document.documentElement
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* private mode */ } }
  }

  // Theme and language
  $('[data-theme-toggle]')?.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    root.dataset.theme = dark ? 'light' : 'dark'
    try { localStorage.theme = root.dataset.theme } catch { /* private mode */ }
  })
  const menus = $$('.menu')
  document.addEventListener('click', e => menus.forEach(m => { if (!m.contains(e.target)) m.open = false }))
  menus.forEach(m => {
    // A panel that would leave the screen opens to the other side.
    const panel = $('.panel', m)
    if (panel) m.addEventListener('toggle', () => {
      panel.classList.remove('to-end')
      const box = panel.getBoundingClientRect()
      panel.classList.toggle('to-end', box.left < 0 || box.right > root.clientWidth)
    })
    m.addEventListener('keydown', e => { if (e.key === 'Escape' && m.open) { m.open = false; $('summary', m).focus() } })
    if (!('hover' in m.dataset) || !matchMedia('(hover: hover)').matches) return
    // Opens under a mouse; a press of the mouse then keeps it open. Touch and keyboard toggle it.
    let wait
    m.addEventListener('mouseenter', () => { clearTimeout(wait); m.open = true })
    m.addEventListener('mouseleave', () => { wait = setTimeout(() => { m.open = false }, 200) })
    $('summary', m).addEventListener('click', e => { if (e.detail) e.preventDefault() })
  })

  // Progress, kept in this browser only
  const done = new Set(store.get('done', []))
  function paint() {
    $$('[data-lesson]').forEach(a => a.classList.toggle('is-done', done.has(a.dataset.lesson)))
    $$('[data-progress]').forEach(el => {
      const rows = $$(`[data-unit="${el.dataset.progress}"] [data-lesson], #${el.dataset.progress} [data-lesson]`)
      const n = rows.filter(r => done.has(r.dataset.lesson)).length
      el.textContent = n ? `${n}/${rows.length} ✓ ` : ''
    })
    const total = $('[data-total]')
    if (total) total.textContent = `${$$('.tree [data-lesson]').filter(r => done.has(r.dataset.lesson)).length} / ${total.dataset.total}`
    const b = $('[data-done]')
    if (b) {
      const on = done.has($('[data-player]').dataset.slug)
      b.setAttribute('aria-pressed', on)
      $('span', b).textContent = on ? b.dataset.on : b.dataset.off
    }
  }
  function setDone(slug, on) { on ? done.add(slug) : done.delete(slug); store.set('done', [...done]); paint() }
  paint()
  // A press on any link to a lesson starts its video on the next page.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]')
    if (a && a.origin === location.origin && a.pathname.split('/').length === 5 && !a.hasAttribute('aria-current')) try { sessionStorage.play = 1 } catch { /* private mode */ }
  })
  const last = store.get('last')
  const go = $('[data-continue]')
  if (go && last) {
    const row = $(`[data-lesson="${CSS.escape(last)}"]`)
    if (row) { go.href = row.getAttribute('href'); go.dataset.lesson = last; $('span', go).textContent = go.dataset.label }
  }

  // Player: YouTube loads after the first press, and plays only this lesson's part.
  // Its own timeline shows the whole video, so it stays hidden: the bar below shows this lesson from 0:00 to its end.
  const box = $('[data-player]')
  if (box) {
    const { video, slug, next } = box.dataset
    const start = +box.dataset.start
    const end = +box.dataset.end
    const length = end - start
    const bar = $('[data-bar]')
    const seek = $('[data-seek]')
    const clock = $('[data-clock]')
    const auto = $('[data-autoplay]')
    const speeds = [0.75, 1, 1.25, 1.5, 1.75, 2]
    let speed = store.get('speed', 1)
    let player, ready, loading, timer, finished = false, dragging = false, muted = false
    const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
    const at = () => Math.min(Math.max(player.getCurrentTime() - start, 0), length)
    const link = $('[data-play]').href
    const ended = $('[data-ended]')
    const show = s => {
      clock.textContent = time(s)
      seek.setAttribute('aria-valuetext', `${time(s)} / ${time(length)}`)
      if (!dragging) { seek.value = s; bar.style.setProperty('--at', s / length) }
      const marks = $$('[data-at]')
      const now = marks.filter(m => +m.dataset.at <= s).pop()
      marks.forEach(m => m.classList.toggle('is-now', m === now))
    }
    let script
    const api = () => script ??= new Promise((ok, no) => {
      if (window.YT?.Player) return ok()
      window.onYouTubeIframeAPIReady = ok
      const s = document.createElement('script')
      s.src = 'https://www.youtube.com/iframe_api'
      s.onerror = no
      document.head.append(s)
    })
    async function play(from = 0) {
      ended.hidden = true
      box.classList.remove('is-ended')
      if (ready) { cancel(); finished = false; player.seekTo(start + from, true); if (player.getPlayerState() !== YT.PlayerState.PLAYING) player.playVideo(); return }
      if (loading || !navigator.onLine) return
      loading = true
      store.set('last', slug)
      box.classList.add('is-loading')
      if ($('[data-loading]')) $('[data-loading]').hidden = false
      try { await api() } catch { location.href = link; return }
      const holder = document.createElement('div')
      box.prepend(holder)
      // The poster stays until the picture moves, or until YouTube waits for a press.
      const reveal = () => { box.classList.remove('is-loading', 'is-intro'); $('[data-play]', box)?.remove(); $('[data-loading]', box)?.remove() }
      // YouTube shows its buttons for three seconds. The title of the lesson stays that long, the sound plays.
      const intro = () => {
        if (!box.classList.contains('is-loading')) return
        box.classList.replace('is-loading', 'is-intro')
        $('[data-loading]', box)?.remove()
        setTimeout(reveal, 3200)
      }
      player = new YT.Player(holder, {
        host: 'https://www.youtube-nocookie.com', videoId: video, width: '100%', height: '100%',
        playerVars: { autoplay: 1, controls: 0, disablekb: 1, start: Math.floor(start + from), rel: 0, iv_load_policy: 3, playsinline: 1, hl: lang, cc_lang_pref: lang, cc_load_policy: lang === 'en' ? 0 : 1, origin: location.origin },
        events: {
          onReady: () => {
            ready = true
            sounds()
            player.setPlaybackRate(speed)
            // YouTube starts at a whole second, the lesson at a tenth.
            player.seekTo(start + from, true)
            player.playVideo()
            // Always with sound. A browser that does not allow that yet shows YouTube's play button instead.
            setTimeout(() => { if (box.classList.contains('is-loading')) reveal() }, 4000)
          },
          onApiChange: () => { lang === 'en' ? player.setOption('captions', 'track', {}) : captions() },
          onError: () => { location.href = link },
          onStateChange: e => {
            const on = e.data === YT.PlayerState.PLAYING
            bar.classList.toggle('is-playing', on)
            // From the first picture on, the page takes the mouse. YouTube shows its title and other videos only to a mouse over its frame.
            if (on) box.classList.add('is-ours')
            clearInterval(timer)
            if (on) {
              intro()
              cancel()
              ahead()
              if (at() < length - 1.5) finished = false
              timer = setInterval(() => { show(at()); if (player.isMuted() !== muted) quiet(player.isMuted()); if (player.getCurrentTime() >= end) finish() }, 250)
            }
            if (e.data === YT.PlayerState.ENDED) finish()
          }
        }
      })
    }
    // Captions in the language of the page, translated by YouTube.
    let translated = lang === 'en'
    function captions() {
      if (translated) return
      const code = { zh: 'zh-Hans' }[lang] || lang
      const to = (player.getOption('captions', 'translationLanguages') || []).find(x => x.languageCode === code)
      if (!to) return
      translated = true
      player.setOption('captions', 'track', { languageCode: 'en', translationLanguage: to })
    }
    // The page of the next lesson is fetched while this one plays.
    let fetched = !next
    const ahead = () => { if (fetched) return; fetched = true; document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href: next })) }
    let countdown
    const cancel = () => { clearInterval(countdown); const c = $('[data-count]'); if (c) c.textContent = '' }
    function finish() {
      if (finished) return
      finished = true
      clearInterval(timer)
      player.pauseVideo()
      show(length)
      setDone(slug, true)
      box.classList.add('is-ended')
      ended.hidden = false
      if (!next || !auto.checked) return
      let left = 5
      const count = $('[data-count]')
      count.textContent = `(${left})`
      countdown = setInterval(() => { count.textContent = `(${--left})`; if (left <= 0) { cancel(); try { sessionStorage.play = 1 } catch { /* private mode */ } location.href = next } }, 1000)
    }
    const toggle = () => {
      if (!ready) return play()
      if (finished) return play(0)
      player.getPlayerState() === YT.PlayerState.PLAYING ? player.pauseVideo() : player.playVideo()
    }
    const jump = by => ready && play(Math.min(Math.max(at() + by, 0), length - 1))
    const rate = $('[data-speed]')
    if (!speeds.includes(speed)) speed = 1
    rate.value = speed
    rate.addEventListener('change', () => {
      speed = +rate.value
      store.set('speed', speed)
      if (ready) player.setPlaybackRate(speed)
    })
    const sound = $('[data-mute]')
    const level = $('[data-volume]')
    level.value = store.get('volume', 100)
    const quiet = on => { muted = on; sound.setAttribute('aria-pressed', on); level.style.setProperty('--v', on ? 0 : level.value / 100) }
    const sounds = () => { player.setVolume(+level.value); muted ? player.mute() : player.unMute() }
    const mute = () => { if (muted && +level.value === 0) level.value = 100; quiet(!muted); if (ready) sounds() }
    sound.addEventListener('click', mute)
    level.addEventListener('input', () => {
      quiet(+level.value === 0)
      if (level.value > 0) store.set('volume', +level.value)
      if (ready) sounds()
    })
    quiet(false)
    // What is at this place of the bar: the time and the key moment.
    const peek = $('[data-peek]')
    const moments = $$('.timeline [data-at]').map(a => ({ at: +a.dataset.at, label: $('strong', a).textContent }))
    seek.addEventListener('pointermove', e => {
      const r = seek.getBoundingClientRect()
      const p = Math.min(Math.max((e.clientX - r.left - 8) / (r.width - 16), 0), 1)
      const s = p * length
      const m = moments.filter(x => x.at <= s).pop()
      peek.textContent = m ? `${time(s)} · ${m.label}` : time(s)
      peek.hidden = false
      const half = peek.offsetWidth / 2
      peek.style.left = `${Math.min(Math.max(8 + p * (r.width - 16), half), r.width - half)}px`
    })
    for (const x of ['pointerleave', 'pointerup', 'pointercancel']) seek.addEventListener(x, () => { peek.hidden = true })
    // Get the player ready as soon as a hand moves towards it.
    $('[data-play]').addEventListener('pointerenter', () => {
      document.head.append(Object.assign(document.createElement('link'), { rel: 'preconnect', href: 'https://www.youtube-nocookie.com' }))
      api().catch(() => { script = null })
    }, { once: true })
    $('[data-replay]').addEventListener('click', () => play(0))
    const stage = box.parentElement
    // On a phone the video scrolls away with the page: a key moment brings it back.
    const toVideo = () => { if (box.getBoundingClientRect().top < 56) stage.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }
    const full = $('[data-full]')
    if (stage.requestFullscreen) full.addEventListener('click', () => { document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen() })
    else full.hidden = true
    $('[data-play]').addEventListener('click', e => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); play() } })
    $('[data-toggle]').addEventListener('click', toggle)
    box.addEventListener('click', e => { if (e.target === box && ready && !finished) toggle() })
    $$('[data-jump]').forEach(b => b.addEventListener('click', () => jump(+b.dataset.jump)))
    seek.addEventListener('input', () => { dragging = true; clock.textContent = time(+seek.value); bar.style.setProperty('--at', seek.value / length) })
    seek.addEventListener('change', () => { dragging = false; play(Math.min(+seek.value, length - 1)) })
    $$('[data-at]').forEach(a => a.addEventListener('click', e => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); play(+a.dataset.at); toVideo() } }))
    $('[data-done]').addEventListener('click', () => setDone(slug, !done.has(slug)))
    $('[data-share]').addEventListener('click', async e => {
      const b = e.currentTarget
      await navigator.clipboard.writeText(location.origin + location.pathname)
      $('span', b).textContent = b.dataset.copied
    })
    auto.checked = store.get('autoplay', true)
    auto.addEventListener('change', () => { store.set('autoplay', auto.checked); if (!auto.checked) cancel() })
    document.addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, select, button, a, summary, dialog, pre')) return
      if (e.key === 'k' || e.key === ' ') { e.preventDefault(); toggle() }
      if (e.key === 'j') jump(-10)
      if (e.key === 'l') jump(10)
      if (e.key === 'm') mute()
      if (e.key === 'f') full.click()
    })
    const t = parseInt(new URLSearchParams(location.search).get('t'), 10)
    if (t >= 0 && t < length) play(t)
    else {
      let wanted = location.hash === '#play'
      try { wanted ||= !!sessionStorage.play; delete sessionStorage.play } catch { /* private mode */ }
      if (location.hash === '#play') history.replaceState(null, '', location.pathname)
      if (wanted) play()
    }
  }

  // Course tree: show where the reader is
  const here = $('.tree [aria-current], .tree .is-here')
  const toHere = () => { if (here) { const tree = $('[data-tree]'); tree.scrollTop = here.offsetTop - tree.clientHeight / 3 } }
  toHere()
  const side = $('[data-side]')
  if (side) {
    const state = () => side.setAttribute('aria-expanded', !root.classList.contains('is-wide'))
    state()
    const turn = () => {
      const closed = root.classList.toggle('is-wide')
      try { localStorage.wide = closed ? '1' : '0' } catch { /* private mode */ }
      state()
      toHere()
    }
    side.addEventListener('click', turn)
    // In the closed panel a section is only an icon: a press opens the panel at that section.
    const tree = $('[data-tree]')
    tree.addEventListener('click', e => {
      const section = e.target.closest('summary')?.parentElement
      if (!section || !root.classList.contains('is-wide') || !matchMedia('(min-width: 64rem)').matches) return
      e.preventDefault()
      turn()
      section.open = true
      tree.scrollTop = section.offsetTop - 56
    })
  }

  // Tabs: without this script the parts simply follow each other
  const tabs = $('[data-tabs]')
  if (tabs) {
    const parts = $$('section', tabs)
    const bar = document.createElement('div')
    bar.setAttribute('role', 'tablist')
    const buttons = parts.map(part => {
      const b = document.createElement('button')
      b.type = 'button'
      b.append(...[...$('h2', part).childNodes].map(n => n.cloneNode(true)))
      Object.entries({ role: 'tab', id: `tab-${part.id}`, 'aria-controls': part.id }).forEach(([k, v]) => b.setAttribute(k, v))
      part.setAttribute('role', 'tabpanel')
      part.setAttribute('aria-labelledby', b.id)
      bar.append(b)
      return b
    })
    const select = i => parts.forEach((part, n) => { part.hidden = n !== i; buttons[n].setAttribute('aria-selected', n === i); buttons[n].tabIndex = n === i ? 0 : -1 })
    buttons.forEach((b, i) => b.addEventListener('click', () => select(i)))
    bar.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
      if (!step) return
      const i = (buttons.indexOf(e.target) + step * (root.dir === 'rtl' ? -1 : 1) + buttons.length) % buttons.length
      select(i)
      buttons[i].focus()
    })
    tabs.prepend(bar)
    tabs.classList.add('is-ready')
    select(Math.max(parts.findIndex(p => `#${p.id}` === location.hash), 0))
  }

  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const label = b.textContent
    await navigator.clipboard.writeText($('code', b.closest('figure')).textContent)
    b.textContent = b.dataset.copied
    setTimeout(() => { b.textContent = label }, 2000)
  }))

  // Search
  const dialog = $('[data-dialog]')
  if (dialog) {
    const input = $('input', dialog)
    const list = $('[data-results]')
    let index
    const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    function find() {
      const words = plain(input.value).split(/\s+/).filter(Boolean)
      const hits = index.map(x => {
        const title = plain(x.t), all = plain(`${x.t} ${x.d} ${x.s}`)
        return { x, n: words.every(w => all.includes(w)) ? 1 + words.filter(w => title.includes(w)).length : 0 }
      }).filter(h => h.n).sort((a, b) => b.n - a.n).slice(0, 20)
      list.replaceChildren(...hits.map(({ x }) => {
        const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('small')
        a.href = x.u; a.textContent = x.t; s.textContent = [x.s, x.m].filter(Boolean).join(' · ')
        a.append(s); li.append(a)
        return li
      }))
      $('[data-none]').hidden = hits.length > 0
    }
    const open = async () => {
      if (dialog.open) return
      dialog.showModal()
      input.focus()
      index ??= await fetch(`/assets/search/${lang}.json`).then(r => r.json()).catch(() => [])
      find()
    }
    $$('[data-search], [data-search-open]').forEach(b => b.addEventListener('click', open))
    input.addEventListener('input', () => index && find())
    $('form', dialog).addEventListener('submit', e => { if (e.submitter) return; e.preventDefault(); $('a', list)?.click() })
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('a', list)?.click() } })
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })
    document.addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input')) { e.preventDefault(); open() } })
  }

  // Promotions: asked for when they come near the screen, hidden when empty.
  const promos = $$('[data-promo]').filter(p => p.offsetParent || p.closest('[role="tabpanel"], .tree'))
  const local = ['localhost', '127.0.0.1'].includes(location.hostname)
  if (promos.length && !local) {
    const request = p => {
      const ins = document.createElement('ins')
      ins.className = 'adsbygoogle'
      const { fit, height } = p.dataset
      const size = fit ? [fit === 'wide' ? [970, 728, 468].find(w => w <= p.clientWidth) || 320 : Math.min(p.clientWidth, 300), fit === 'tall' ? Math.min(p.clientHeight, 1200) : height] : p.dataset.size?.split('x')
      ins.style.cssText = size ? `display:inline-block;width:${size[0]}px;height:${size[1]}px` : 'display:block'
      Object.assign(ins.dataset, { adClient: p.dataset.client, adSlot: p.dataset.slot })
      if (p.dataset.format) ins.dataset.adFormat = p.dataset.format
      if (p.dataset.layout) ins.dataset.adLayout = p.dataset.layout
      if (p.dataset.format === 'horizontal') ins.dataset.fullWidthResponsive = 'false'
      new MutationObserver(() => { if (ins.dataset.adStatus === 'unfilled') p.parentElement.classList.add('is-empty') }).observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] })
      p.append(ins)
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    }
    const start = () => {
      const s = document.createElement('script')
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${promos[0].dataset.client}`
      s.async = true
      s.crossOrigin = 'anonymous'
      s.onerror = () => promos.forEach(p => p.parentElement.classList.add('is-empty'))
      document.head.append(s)
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); request(e.target) } }), { rootMargin: '400px 0px' })
      promos.forEach(p => io.observe(p))
    }
    const idle = () => (window.requestIdleCallback || setTimeout)(start)
    document.readyState === 'complete' ? idle() : addEventListener('load', idle)
  }

  // App: offline copy, notice and install button
  const note = $('[data-offline]')
  const net = () => { if (note) note.hidden = navigator.onLine }
  addEventListener('online', net); addEventListener('offline', net); net()
  if ('serviceWorker' in navigator) {
    addEventListener('load', async () => {
      await navigator.serviceWorker.register('/sw.js')
      const reg = await navigator.serviceWorker.ready
      setTimeout(() => reg.active.postMessage({ type: 'save', lang, urls: [home, ...$$('.tree .is-here a[data-lesson]').map(a => a.getAttribute('href'))] }), 3000)
    })
  }
  const install = $('[data-install]')
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault()
    install.hidden = false
    install.onclick = async () => { await e.prompt(); install.hidden = true }
  })
})()
