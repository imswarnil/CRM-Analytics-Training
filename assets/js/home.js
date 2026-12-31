/* Home page. Three small elements that only add to HTML which already works:
   every lesson link is in the page, and each section opens without this file. */
(() => {
  const $ = (s, el = document) => el.querySelector(s)
  const $$ = (s, el = document) => [...el.querySelectorAll(s)]
  // app.js points the start button at the lesson the reader stopped at. This runs a function
  // now and again when the page is ready, so the order of the two files does not matter.
  const settled = fn => { fn(); document.addEventListener('DOMContentLoaded', fn); addEventListener('pageshow', fn) }
  // The lesson link that the start button leads to.
  const next = () => {
    const key = $('[data-continue]')?.dataset.lesson
    return $$('course-tracks a[data-lesson]').find(a => a.dataset.lesson === key)
  }

  // <section-card>: one open section at a time. The one that was pressed stays where it is on the screen.
  customElements.define('section-card', class extends HTMLElement {
    connectedCallback() {
      const box = $('details', this)
      const top = $('summary', this)
      box.addEventListener('toggle', () => {
        if (!box.open) return
        const others = $$('section-card details[open]').filter(d => d !== box)
        if (!others.length) return
        // The browser must not also correct the scroll position for what closes above.
        const root = document.documentElement
        root.style.overflowAnchor = 'none'
        const before = top.getBoundingClientRect().top
        others.forEach(d => { d.open = false })
        scrollBy({ top: top.getBoundingClientRect().top - before, behavior: 'instant' })
        requestAnimationFrame(() => { root.style.overflowAnchor = '' })
      })
    }
  })

  // <course-tracks>: opens the section an address points to, and marks the section to go on with.
  customElements.define('course-tracks', class extends HTMLElement {
    connectedCallback() {
      const target = () => {
        let box
        try { box = document.getElementById(decodeURIComponent(location.hash.slice(1))) } catch { /* not an id */ }
        if (box?.matches('details') && this.contains(box)) { box.open = true; box.scrollIntoView() }
      }
      target()
      addEventListener('hashchange', target)
      settled(() => {
        const a = next()
        $$('a.is-here', this).forEach(x => x.classList.remove('is-here'))
        a?.classList.add('is-here')
        $$('section-card', this).forEach(card => card.toggleAttribute('current', !!a && card.contains(a)))
      })
    }
  })

  // <lesson-poster>: the picture of the hero shows the lesson to go on with, in the bar of its own section.
  customElements.define('lesson-poster', class extends HTMLElement {
    connectedCallback() {
      const link = $('a', this)
      const seconds = time => time.textContent.split(':').reduce((sum, part) => sum * 60 + +part, 0)
      settled(() => {
        const a = next()
        if (!a || a.dataset.lesson === link.dataset.lesson) return
        link.href = a.href
        link.dataset.lesson = a.dataset.lesson
        $('small', this).textContent = $('h4', a.closest('details')).lastChild.textContent
        $('strong', this).textContent = $('span', a).textContent
        $('time', this).textContent = $('time', a).textContent
        $('.h-clips', this).replaceChildren(...$$('a[data-lesson]', a.closest('ol')).map(row => {
          const clip = document.createElement('i')
          clip.style.flexGrow = seconds($('time', row))
          clip.classList.toggle('is-on', row === a)
          return clip
        }))
      })
    }
  })
})()
