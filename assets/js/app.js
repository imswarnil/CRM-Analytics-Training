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
  const menu = $('.menu')
  document.addEventListener('click', e => { if (menu?.open && !menu.contains(e.target)) menu.open = false })
  menu?.addEventListener('keydown', e => { if (e.key === 'Escape') { menu.open = false; $('summary', menu).focus() } })

  // Progress, kept in this browser only
  const done = new Set(store.get('done', []))
  function paint() {
    $$('[data-lesson]').forEach(a => a.classList.toggle('is-done', done.has(a.dataset.lesson)))
    $$('[data-progress]').forEach(el => {
      const rows = $$(`[data-unit="${el.dataset.progress}"] [data-lesson], #${el.dataset.progress} [data-lesson]`)
      const n = rows.filter(r => done.has(r.dataset.lesson)).length
      el.textContent = n ? `${n}/${rows.length} ✓ ` : ''
    })
    const b = $('[data-done]')
    if (b) {
      const on = done.has($('[data-player]').dataset.slug)
      b.setAttribute('aria-pressed', on)
      $('span', b).textContent = on ? b.dataset.on : b.dataset.off
    }
  }
  function setDone(slug, on) { on ? done.add(slug) : done.delete(slug); store.set('done', [...done]); paint() }
  paint()
  const last = store.get('last')
  const go = $('[data-continue]')
  if (go && last) {
    const row = $(`[data-lesson="${CSS.escape(last)}"]`)
    if (row) { go.href = row.getAttribute('href') + '#play'; $('span', go).textContent = go.dataset.label }
  }

  // Player: YouTube loads after the first press, and plays only this lesson's part.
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
    const speeds = [1, 1.25, 1.5, 1.75, 2, 0.75]
    let speed = store.get('speed', 1)
    let player, ready, loading, timer, finished = false, dragging = false
    const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
    const at = () => Math.min(Math.max(player.getCurrentTime() - start, 0), length)
    const show = s => {
      clock.textContent = `${time(s)} / ${time(length)}`
      if (!dragging) seek.value = s
      const marks = $$('[data-at]')
      const now = marks.filter(m => +m.dataset.at <= s).pop()
      marks.forEach(m => m.classList.toggle('is-now', m === now))
    }
    const api = () => new Promise((ok, no) => {
      if (window.YT?.Player) return ok()
      window.onYouTubeIframeAPIReady = ok
      const s = document.createElement('script')
      s.src = 'https://www.youtube.com/iframe_api'
      s.onerror = no
      document.head.append(s)
    })
    async function play(from = 0) {
      if (ready) { cancel(); finished = false; player.seekTo(start + from, true); player.playVideo(); return }
      if (loading) return
      loading = true
      store.set('last', slug)
      const link = $('[data-play]').href
      try { await api() } catch { location.href = link; return }
      const holder = document.createElement('div')
      box.replaceChildren(holder)
      player = new YT.Player(holder, {
        host: 'https://www.youtube-nocookie.com', videoId: video, width: '100%', height: '100%',
        playerVars: { autoplay: 1, start: start + from, end, rel: 0, playsinline: 1, hl: lang, cc_lang_pref: lang, cc_load_policy: lang === 'en' ? 0 : 1, origin: location.origin },
        events: {
          onReady: () => { ready = true; player.setPlaybackRate(speed); player.playVideo() },
          onError: () => { location.href = link },
          onStateChange: e => {
            const on = e.data === YT.PlayerState.PLAYING
            bar.classList.toggle('is-playing', on)
            clearInterval(timer)
            if (on) {
              cancel()
              if (at() < length - 1.5) finished = false
              timer = setInterval(() => { show(at()); if (player.getCurrentTime() >= end) finish() }, 250)
            }
            if (e.data === YT.PlayerState.ENDED) finish()
          }
        }
      })
    }
    let countdown
    const cancel = () => { clearInterval(countdown); const c = $('[data-count]'); if (c) c.textContent = '' }
    function finish() {
      if (finished) return
      finished = true
      clearInterval(timer)
      player.pauseVideo()
      show(length)
      setDone(slug, true)
      if (!next || !auto.checked) return
      let left = 5
      const count = $('[data-count]')
      count.textContent = `(${left})`
      countdown = setInterval(() => { count.textContent = `(${--left})`; if (left <= 0) { cancel(); location.href = next + '#play' } }, 1000)
    }
    const toggle = () => {
      if (!ready) return play()
      if (finished) return play(0)
      player.getPlayerState() === YT.PlayerState.PLAYING ? player.pauseVideo() : player.playVideo()
    }
    const jump = by => ready && play(Math.min(Math.max(at() + by, 0), length - 1))
    const rate = $('[data-speed]')
    const label = () => { rate.textContent = `${speed}×`; rate.setAttribute('aria-label', `${rate.dataset.label} ${speed}×`) }
    label()
    rate.addEventListener('click', () => {
      speed = speeds[(speeds.indexOf(speed) + 1) % speeds.length]
      store.set('speed', speed)
      label()
      if (ready) player.setPlaybackRate(speed)
    })
    $('[data-play]').addEventListener('click', e => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); play() } })
    $('[data-toggle]').addEventListener('click', toggle)
    $('[data-back]').addEventListener('click', () => jump(-10))
    seek.addEventListener('input', () => { dragging = true; clock.textContent = `${time(+seek.value)} / ${time(length)}` })
    seek.addEventListener('change', () => { dragging = false; play(Math.min(+seek.value, length - 1)) })
    $$('[data-at]').forEach(a => a.addEventListener('click', e => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); play(+a.dataset.at) } }))
    $('[data-wide]').addEventListener('click', () => { const on = root.classList.toggle('is-wide'); try { localStorage.wide = on ? '1' : '0' } catch { /* private mode */ } })
    $('[data-done]').addEventListener('click', () => setDone(slug, !done.has(slug)))
    $('[data-share]').addEventListener('click', async e => {
      const b = e.currentTarget
      await navigator.clipboard.writeText(location.origin + location.pathname)
      $('span', b).textContent = b.dataset.copied
    })
    auto.checked = store.get('autoplay', true)
    auto.addEventListener('change', () => { store.set('autoplay', auto.checked); if (!auto.checked) cancel() })
    document.addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, button, a, summary, dialog')) return
      if (e.key === 'k' || e.key === ' ') { e.preventDefault(); toggle() }
      if (e.key === 'j') jump(-10)
      if (e.key === 'l') jump(10)
    })
    const t = parseInt(new URLSearchParams(location.search).get('t'), 10)
    if (t >= 0 && t < length) play(t)
    else if (location.hash === '#play') { history.replaceState(null, '', location.pathname); play() }
  }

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
    $('[data-search]').addEventListener('click', open)
    input.addEventListener('input', () => index && find())
    $('form', dialog).addEventListener('submit', e => { if (e.submitter) return; e.preventDefault(); $('a', list)?.click() })
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('a', list)?.click() } })
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })
    document.addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input')) { e.preventDefault(); open() } })
  }

  // Promotions: asked for when they come near the screen, hidden when empty.
  const promos = $$('[data-promo]').filter(p => p.offsetParent)
  const local = ['localhost', '127.0.0.1'].includes(location.hostname)
  if (promos.length && !local) {
    const request = p => {
      const ins = document.createElement('ins')
      ins.className = 'adsbygoogle'
      ins.style.display = 'block'
      Object.assign(ins.dataset, { adClient: p.dataset.client, adSlot: p.dataset.slot, adFormat: p.dataset.format })
      if (p.dataset.layout) ins.dataset.adLayout = p.dataset.layout
      if (!['fluid', 'autorelaxed'].includes(p.dataset.format)) ins.dataset.fullWidthResponsive = 'false'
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
      setTimeout(() => reg.active.postMessage({ type: 'save', lang, home }), 3000)
    })
  }
  const install = $('[data-install]')
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault()
    install.hidden = false
    install.onclick = async () => { await e.prompt(); install.hidden = true }
  })
})()
