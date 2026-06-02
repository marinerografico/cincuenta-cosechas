import { useEffect } from 'react'
import Lenis from 'lenis'
import './cincuenta-cosechas.css'

type Cosecha = {
  year: string
  idx: string
  title: string
  anada: Array<{ l: string; v: string }>
  body: string
  note: string
}

const cosechas: Cosecha[] = [
  {
    year: '1976',
    idx: '01 — 1976 · Fundación',
    title: 'La primera prensa',
    anada: [
      { l: 'Uva', v: 'Pardina' },
      { l: 'Suelo', v: 'Barro · 600 m' },
      { l: 'Añada', v: 'Cálida' },
    ],
    body: 'Viticultores de Aceuchal firman el acta y comparten la primera prensa. El objetivo, desde el primer día: hacer vino de calidad con lo que da esta tierra. La cosecha fue modesta. Pero salió.',
    note: '«Poco vino, pero nuestro.»',
  },
  {
    year: '1981',
    idx: '02 — 1981 · Sede propia',
    title: 'La bodega primera',
    anada: [
      { l: 'Barricas', v: 'Primeras propias' },
      { l: 'Socios', v: '34' },
      { l: 'Añada', v: 'Equilibrada' },
    ],
    body: 'Se levanta la bodega común. El vino deja de repartirse por las casas y empieza a tener un nombre y un lugar. La cooperativa ya es algo que se puede señalar con el dedo.',
    note: '«Aquí cabrá todo el pueblo.»',
  },
  {
    year: '1989',
    idx: '03 — 1989 · Gran añada',
    title: 'El año que todo salió',
    anada: [
      { l: 'Añada', v: 'Excepcional' },
      { l: 'Vendimia', v: 'Tardía' },
      { l: 'Carácter', v: 'Concentrado' },
    ],
    body: 'Verano largo y seco, vendimia tardía. La mejor añada de la primera generación. Aún se guardan botellas de aquel año, que solo se abren en bodas y entierros.',
    note: '«Guardad seis cajas. No se venden.»',
  },
  {
    year: '1995',
    idx: '04 — 1995 · Modernización',
    title: 'El depósito de acero',
    anada: [
      { l: 'Avance', v: 'Control de Tª' },
      { l: 'Socios', v: '97' },
      { l: 'Añada', v: 'Fresca' },
    ],
    body: 'Llega el acero inoxidable y el control de temperatura. Los viejos desconfían; los jóvenes empujan. Aprenden que modernizarse no es traicionar la memoria, sino cuidarla mejor.',
    note: '«Lo de siempre, pero más limpio.»',
  },
  {
    year: '2005',
    idx: '05 — 2005 · Relevo',
    title: 'El relevo generacional',
    anada: [
      { l: 'Uvas', v: '+ Tempranillo' },
      { l: 'Socios', v: '186' },
      { l: 'Añada', v: 'Madura' },
    ],
    body: 'Los hijos de los fundadores toman las riendas. Traen ideas nuevas, pero la primera vendimia que dirigen la hacen con las manos de sus padres encima de las suyas. El saber se pasa tocando.',
    note: '«Hazlo tú, que yo miro.»',
  },
  {
    year: '2016',
    idx: '06 — 2016 · Reconocimiento',
    title: 'El vino que salió del pueblo',
    anada: [
      { l: 'Sello', v: 'DO Guadiana' },
      { l: 'Socios', v: '271' },
      { l: 'Añada', v: 'Fina' },
    ],
    body: 'Un jurado de fuera prueba el vino y le da un premio. Lo que se hacía por costumbre se reconoce como excelencia. Nada cambió en la bodega; cambió cómo el mundo los miraba.',
    note: '«No hicimos nada distinto.»',
  },
]

function App() {
  useEffect(() => {
    document.body.classList.add('lock')

    const loader = document.getElementById('loader')
    const lbar = document.getElementById('lbar') as HTMLElement | null
    const ln = document.getElementById('ln') as HTMLElement | null
    const t0 = performance.now()
    const dur = 1400

    let masterRaf = 0
    let lenisRaf = 0
    let followRaf = 0

    const lp = (now: number) => {
      const p = Math.min(1, (now - t0) / dur)
      const e = 1 - Math.pow(1 - p, 3)
      if (lbar) lbar.style.width = `${p * 100}%`
      if (ln) ln.textContent = String(Math.round(50 * e))
      if (p < 1) requestAnimationFrame(lp)
      else {
        window.setTimeout(() => {
          loader?.classList.add('done')
          document.body.classList.remove('lock')
        }, 300)
      }
    }
    requestAnimationFrame(lp)

    const lenis = new Lenis({ lerp: 0.085 })
    const lenisLoop = (t: number) => {
      lenis.raf(t)
      lenisRaf = requestAnimationFrame(lenisLoop)
    }
    lenisRaf = requestAnimationFrame(lenisLoop)

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target as HTMLElement).classList.add('in')),
      { threshold: 0.2 }
    )
    document
      .querySelectorAll('.cosecha,.flavor,.finale,.statement')
      .forEach((el) => io.observe(el))

    const st = document.getElementById('stmt')
    if (st && !st.dataset.built) {
      st.dataset.built = '1'
      const wk = document.createTreeWalker(st, NodeFilter.SHOW_TEXT)
      const ns: Node[] = []
      while (wk.nextNode()) ns.push(wk.currentNode)
      ns.forEach((n) => {
        const f = document.createDocumentFragment()
        ;(n.textContent ?? '').split(/(\s+)/).forEach((w) => {
          if (!w.trim()) f.appendChild(document.createTextNode(w))
          else {
            const s = document.createElement('span')
            s.className = 'w'
            s.textContent = w
            f.appendChild(s)
          }
        })
        n.parentNode?.replaceChild(f, n)
      })
    }

    const words = Array.from(document.querySelectorAll('#stmt .w')) as HTMLElement[]
    const h1 = document.querySelector('.hero h1') as HTMLElement | null
    const stmtScroll = () => {
      if (!st || words.length === 0) return
      const r = st.getBoundingClientRect()
      const a = window.innerHeight * 0.82
      const b = window.innerHeight * 0.3
      const p = Math.min(1, Math.max(0, (a - r.top) / (a - b)))
      const n = Math.floor(p * words.length)
      words.forEach((w, i) => w.classList.toggle('on', i <= n))
    }

    const heroDesktop = matchMedia('(min-width:820px)').matches
    const liveType = () => {
      if (!h1 || heroDesktop) return
      const y = Math.min(1, window.scrollY / window.innerHeight)
      h1.style.fontVariationSettings = `'opsz' ${Math.round(144 - y * 60)}`
      h1.style.letterSpacing = `${(-0.035 + y * 0.02).toFixed(3)}em`
    }

    const flavorVideo = document.querySelector('.flavor-video') as HTMLVideoElement | null
    if (flavorVideo && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      flavorVideo.pause()
      flavorVideo.removeAttribute('autoplay')
    }

    const loop = () => {
      stmtScroll()
      liveType()
      masterRaf = requestAnimationFrame(loop)
    }
    masterRaf = requestAnimationFrame(loop)

    const IMAGES: Record<string, string[]> = {
      '1976': ['La primera prensa', 'Las once familias', 'El primer mosto'],
      '1981': ['La bodega nueva', 'Primeras barricas', 'La inauguración'],
      '1989': ['Vendimia tardía', 'La gran añada', 'El viñedo en septiembre'],
      '1995': ['Depósitos de acero', 'La sala nueva', 'Control de temperatura'],
      '2005': ['El relevo', 'Padre e hijo', 'Primera vendimia dirigida'],
      '2016': ['El premio', 'La etiqueta premiada', 'Cata del jurado'],
    }

    const placeholder = (year: string, i: number) => {
      const hues: Record<string, number> = {
        '1976': 28,
        '1981': 36,
        '1989': 18,
        '1995': 200,
        '2005': 12,
        '2016': 345,
      }
      const h = (hues[year] ?? 20) + i * 8
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><defs><radialGradient id='g' cx='40%' cy='30%'><stop offset='0' stop-color='hsl(${h},32%,32%)'/><stop offset='1' stop-color='hsl(${h},38%,10%)'/></radialGradient><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/><feColorMatrix type='saturate' values='0'/></filter></defs><rect width='400' height='500' fill='url(#g)'/><rect width='400' height='500' filter='url(#n)' opacity='0.08'/><text x='28' y='470' font-family='monospace' font-size='13' letter-spacing='2' fill='rgba(236,228,212,0.5)'>${year} · ${String(i + 1).padStart(2, '0')}</text></svg>`
      return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
    }

    const fine = matchMedia('(hover:hover) and (pointer:fine)').matches
    const cosNodes = Array.from(document.querySelectorAll('.cosecha')) as HTMLElement[]
    const cleanups: Array<() => void> = []

    if (fine) {
      const stage = document.getElementById('hoverstage')
      const archBody = document.getElementById('archBody')
      if (stage && archBody) {
        const cap = document.createElement('div')
        cap.className = 'hv-cap'
        stage.appendChild(cap)

        let active: string | null = null
        let imgs: HTMLImageElement[] = []
        let idx = 0
        let lastSwap = 0
        let mx = 0
        let my = 0
        let tx = 0
        let ty = 0

        cosNodes.forEach((cos) => {
          const year = cos.dataset.year ?? ''
          const onEnter = () => {
            active = year
            archBody.classList.add('hovering')
            imgs.forEach((el) => el.remove())
            imgs = []
            idx = 0
            ;(IMAGES[year] ?? []).forEach((label, i) => {
              const im = document.createElement('img')
              im.className = 'hv-img'
              im.src = placeholder(year, i)
              im.alt = label
              im.dataset.label = label
              stage.appendChild(im)
              imgs.push(im)
            })
            if (imgs[0]) {
              imgs[0].classList.add('show')
              cap.textContent = imgs[0].dataset.label ?? ''
              cap.classList.add('show')
            }
            lastSwap = performance.now()
          }
          const onLeave = () => {
            if (active === year) {
              active = null
              archBody.classList.remove('hovering')
              imgs.forEach((el) => el.classList.remove('show'))
              cap.classList.remove('show')
            }
          }
          cos.addEventListener('pointerenter', onEnter)
          cos.addEventListener('pointerleave', onLeave)
          cleanups.push(() => {
            cos.removeEventListener('pointerenter', onEnter)
            cos.removeEventListener('pointerleave', onLeave)
          })
        })

        const onMove = (e: PointerEvent) => {
          mx = e.clientX
          my = e.clientY
          if (active && imgs.length > 1) {
            const now = performance.now()
            if (now - lastSwap > 420) {
              imgs[idx]?.classList.remove('show')
              idx = (idx + 1) % imgs.length
              imgs[idx]?.classList.add('show')
              cap.textContent = imgs[idx]?.dataset.label ?? ''
              lastSwap = now
            }
          }
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        cleanups.push(() => window.removeEventListener('pointermove', onMove))

        const follow = () => {
          tx += (mx - tx) * 0.12
          ty += (my - ty) * 0.12
          const shown = imgs[idx]
          if (shown) {
            shown.style.left = `${tx}px`
            shown.style.top = `${ty}px`
            const rot = (mx - tx) * 0.04
            shown.style.transform = `translate(-50%,-50%) scale(1) rotate(${rot}deg)`
          }
          cap.style.left = `${mx}px`
          cap.style.top = `${my + (imgs[idx] ? imgs[idx].offsetHeight / 2 + 18 : 0)}px`
          followRaf = requestAnimationFrame(follow)
        }
        followRaf = requestAnimationFrame(follow)
      }
    } else {
      cosNodes.forEach((cos) => {
        const year = cos.dataset.year ?? ''
        const labels = IMAGES[year] ?? []
        if (!labels.length) return

        const wrap = document.createElement('div')
        wrap.className = 'cos-thumbs'
        labels.forEach((label, i) => {
          const im = document.createElement('img')
          im.className = `ct${i === 0 ? ' on' : ''}`
          im.src = placeholder(year, i)
          im.alt = label
          wrap.appendChild(im)
        })
        const yr = document.createElement('span')
        yr.className = 'ct-yr'
        yr.textContent = year
        wrap.appendChild(yr)
        const dots = document.createElement('div')
        dots.className = 'ct-dots'
        labels.forEach((_, i) => {
          const d = document.createElement('span')
          d.className = `ct-dot${i === 0 ? ' on' : ''}`
          dots.appendChild(d)
        })
        wrap.appendChild(dots)
        cos.appendChild(wrap)

        const ims = Array.from(wrap.querySelectorAll('.ct')) as HTMLElement[]
        const dts = Array.from(wrap.querySelectorAll('.ct-dot')) as HTMLElement[]
        let ci = 0
        let timer: number | null = null

        const step = () => {
          ims[ci]?.classList.remove('on')
          dts[ci]?.classList.remove('on')
          ci = (ci + 1) % ims.length
          ims[ci]?.classList.add('on')
          dts[ci]?.classList.add('on')
        }

        const vio = new IntersectionObserver(
          (es) =>
            es.forEach((e) => {
              if (e.isIntersecting) {
                if (!timer) timer = window.setInterval(step, 2200)
              } else if (timer) {
                window.clearInterval(timer)
                timer = null
              }
            }),
          { threshold: 0.4 }
        )
        vio.observe(cos)
        cleanups.push(() => {
          vio.disconnect()
          if (timer) window.clearInterval(timer)
        })
      })
    }

    const buy = document.getElementById('buy') as HTMLButtonElement | null
    const onBuy = (e: MouseEvent) => {
      const btn = e.currentTarget as HTMLButtonElement
      btn.textContent = 'En tu bodega ✓'
      btn.style.background = 'var(--wine)'
    }
    buy?.addEventListener('click', onBuy)

    return () => {
      document.body.classList.remove('lock')
      cancelAnimationFrame(masterRaf)
      cancelAnimationFrame(lenisRaf)
      cancelAnimationFrame(followRaf)
      lenis.destroy()
      io.disconnect()
      cleanups.forEach((c) => c())
      buy?.removeEventListener('click', onBuy)
    }
  }, [])

  return (
    <div>
      <div id="loader">
        <div className="n" id="ln">
          0
        </div>
        <div className="bar" id="lbar" />
      </div>

      <nav>
        <span className="nav-l">Ntra. Sra. de la Soledad</span>
        <span className="nav-c">Aceuchal · Tierra de Barros</span>
        <span className="nav-r">1976 — 2026</span>
      </nav>

      <header className="hero in">
        <div className="hero__foot">
          <h1>
            <span className="line">
              <span>Cincuenta</span>
            </span>
            <span className="line">
              <span>
                <em>cosechas.</em>
              </span>
            </span>
          </h1>
          <div className="meta fade dl2">
            <div className="meta-item">
              <span className="l">Origen</span>
              <span className="v">Aceuchal, Badajoz</span>
            </div>
            <div className="meta-item">
              <span className="l">Denominación</span>
              <span className="v">DO Ribera del Guadiana</span>
            </div>
          </div>
        </div>
      </header>

      <div className="hair" />

      <section className="statement">
        <p id="stmt">
          Medio siglo no es una cifra. Es <em>lo que la tierra dio</em> y <em>lo que aprendimos a darle</em>,
          depositándose cosecha sobre cosecha hasta caber, hoy, en un solo lugar.
        </p>
      </section>

      <div className="arch-tag">
        <span className="t">El archivo, añada a añada</span>
        <span className="s">Seis cosechas · de cincuenta</span>
      </div>

      <div id="hoverstage" />
      <div className="arch-body" id="archBody">
        {cosechas.map((c) => (
          <section key={c.year} className="cosecha" data-year={c.year}>
            <div className="idx">{c.idx}</div>
            <div className="lead">
              <span className="yr">
                <span>{c.year}</span>
              </span>
              <div className="ti">{c.title}</div>
            </div>
            <div className="body">
              <div className="anada fade">
                {c.anada.map((a) => (
                  <div key={a.l}>
                    <span className="l">{a.l}</span>
                    <span className="v">{a.v}</span>
                  </div>
                ))}
              </div>
              <p className="fade">{c.body}</p>
              <p className="note fade">{c.note}</p>
            </div>
          </section>
        ))}
      </div>

      <section className="flavor">
        <div className="col">
          <div className="k">El sabor · lo original y lo aprendido</div>
          <h2>
            Nuestro vino es <em>lo que la viña daba</em> más <em>lo que aprendimos a darle</em>.
          </h2>
          <p>
            El gusto de esta edición no se inventó este año. Se fue depositando, capa sobre capa, durante cincuenta cosechas.
            Abajo, lo que siempre estuvo: la tierra de Aceuchal. Encima, todo lo que medio siglo de manos añadió.
          </p>
          <div className="strata">
            <div className="st">
              <span className="o">Origen</span>
              <span className="n">Suelo de barro</span>
              <span className="d">Mineralidad de la arcilla de Tierra de Barros</span>
            </div>
            <div className="st">
              <span className="o">Origen</span>
              <span className="n">Pardina autóctona</span>
              <span className="d">Frescura, notas florales mediterráneas</span>
            </div>
            <div className="st added">
              <span className="o">Aprendido</span>
              <span className="n">Tempranillo</span>
              <span className="d">Cuerpo y fruta roja, con los años</span>
            </div>
            <div className="st added">
              <span className="o">Aprendido</span>
              <span className="n">Crianza en barrica</span>
              <span className="d">Especia y tiempo, la modernización</span>
            </div>
            <div className="st added">
              <span className="o">Aprendido</span>
              <span className="n">Equilibrio</span>
              <span className="d">El criterio de tres generaciones</span>
            </div>
          </div>
        </div>
        <div className="flavor-media">
          <video
            className="flavor-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/journey-elaboracion-bodega-aerea.png"
            aria-label="Elaboración en bodega, Viña Aceuchal"
          >
            <source src="/videos/flavor-copa.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="finale">
        <div className="lead-line">
          El último cajón del <em>archivo</em>.
        </div>
        <div className="fgrid">
          <div className="fbottle">
            <img
              className="finale__bottle"
              src="/botella-final.png"
              alt="Botella conmemorativa del 50 aniversario"
              width={520}
              height={780}
            />
          </div>
          <div className="finfo in">
            <div className="tag fade">La cosecha número cincuenta</div>
            <h3 className="fade dl1">Cincuenta Cosechas</h3>
            <div className="sub fade dl2">Tinto · Añada 2026 · 1.976 botellas</div>
            <p className="desc fade dl2">
              Pardina autóctona de Aceuchal, sobre suelo de barro, como el primer día. Y encima, todo lo aprendido en
              cincuenta cosechas. Lo original y lo añadido, en una sola botella.
            </p>
            <div className="fmeta fade dl3">
              <div>
                <span className="l">Origen</span>
                <span className="v">Aceuchal</span>
              </div>
              <div>
                <span className="l">Tirada</span>
                <span className="v">1.976 uds</span>
              </div>
              <div>
                <span className="l">Añada</span>
                <span className="v">2026</span>
              </div>
            </div>
            <div className="price fade dl3">
              50 €<small> / botella</small>
            </div>
            <button className="buy fade dl4" id="buy">
              Comprar edición limitada
            </button>
          </div>
        </div>
      </section>

      <footer>
        <span className="f-big">
          Mil novecientos
          <br />
          setenta y seis.
        </span>
        <span className="f-meta">
          Ntra. Sra. de la Soledad
          <br />
          Aceuchal · Tierra de Barros
          <br />
          DO Ribera del Guadiana · 1976—2026
        </span>
      </footer>
    </div>
  )
}

export default App
