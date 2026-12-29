import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { fete } from '../data/fetes'
// 🎄 Décorations de fête : guirlande sous le menu, particules dans le ciel, visiteur qui passe et chapeau sur le logo.
const OR = '#e0a526', IVOIRE = ['#f77f00', '#ffffff', '#009e60']
const COEUR = 'M0 5 C-9 -2 -5 -9 0 -4 C5 -9 9 -2 0 5Z'
const CHAUVE = 'M0 -3 L2 -6 L3 -2 C7 -7 12 -6 15 -2 C11 -2 10 1 8 3 C6 1 3 2 0 7 C-3 2 -6 1 -8 3 C-10 1 -11 -2 -15 -2 C-12 -6 -7 -7 -3 -2 L-2 -6Z'
const ETOILE = 'M0 -8 L2.2 -2.6 8 -2.4 3.5 1.2 5 7 0 3.6 -5 7 -3.5 1.2 -8 -2.4 -2.2 -2.6Z'

const Citrouille = () => (
  <g><path d="M0 -7 C0 -11 3 -12 4 -12" stroke="#3f7d3a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <ellipse cx="-5" rx="6" ry="7.5" fill="#e8730c" /><ellipse cx="5" rx="6" ry="7.5" fill="#e8730c" /><ellipse rx="5.5" ry="8" fill="#ff8f1f" />
    <path d="M-6 -1 L-3.5 -4.5 -1.5 -1Z M6 -1 L3.5 -4.5 1.5 -1Z M-6 2 L-3 3.5 -1 2.4 1 3.5 3 2.4 6 2 C4 6.5 -4 6.5 -6 2Z" fill="#3a1a05" /></g>
)
const Fantome = () => (
  <g><path d="M-7 9 V-1 A7 8 0 0 1 7 -1 V9 L4.6 6.6 2.3 9 0 6.6 -2.3 9 -4.6 6.6Z" fill="#fff" stroke="#a99ad8" strokeWidth=".8" />
    <circle cx="-2.6" cy="-1" r="1.3" fill="#2b2140" /><circle cx="2.6" cy="-1" r="1.3" fill="#2b2140" /><ellipse cy="3" rx="1.4" ry="1.8" fill="#2b2140" /></g>
)
const Boule = ({ c }) => <g><rect x="-2" y="-9" width="4" height="3" rx="1" fill={OR} /><circle r="6.5" fill={c} /><circle cx="-2.2" cy="-2.4" r="1.8" fill="#fff" opacity=".6" /></g>
const Ampoule = ({ c }) => <g><rect x="-2" y="-8" width="4" height="4" rx="1" fill="#5a4a7a" /><path d="M0 9 C-6 4 -5 -4 0 -4 C5 -4 6 4 0 9Z" fill={c} style={{ filter: `drop-shadow(0 0 4px ${c})` }} /></g>
// Ce qui pend à la guirlande, selon la fête
const ORNEMENTS = {
  noel: (i) => (i % 4 === 3 ? <Boule c={['#d7263d', OR][(i >> 2) % 2]} /> : <Ampoule c={['#e63946', '#ffc93c', '#2fae66', '#5b8cff'][i % 4 === 0 ? (i >> 2) % 4 : i % 4]} />),
  'nouvel-an': (i) => (i % 2 ? <Boule c={['#5b3bff', '#c0c4d8', OR][i % 3]} /> : <path d={ETOILE} fill={OR} />),
  halloween: (i) => [<Citrouille key="c" />, <path key="b" d={CHAUVE} fill="#3b2a5c" />, <Fantome key="f" />][i % 3],
  'saint-valentin': (i) => <path d={COEUR} transform="scale(1.3)" fill={['#e0245e', '#8b78ff', '#ff7aa2'][i % 3]} />,
  independance: (i) => <path d="M-9 -7 H9 L0 10Z" fill={IVOIRE[i % 3]} stroke="#0002" strokeWidth=".6" />,
}
export function Guirlande() {
  if (!fete) return null
  return (
    <div aria-hidden="true" className="pointer-events-none absolute left-0 top-full flex w-full overflow-hidden">
      {Array.from({ length: 16 }, (_, s) => (
        <svg key={s} width="160" height="38" viewBox="0 0 160 38" className="shrink-0">
          <path d="M0 0 Q80 26 160 0" fill="none" stroke={fete === 'noel' ? '#2f7d4f' : '#8b78ff'} strokeWidth="1.6" />
          {[.1, .3, .5, .7, .9].map((t, k) => (
            <g key={k} transform={`translate(${160 * t} ${52 * t * (1 - t) + 9})`}>
              <g className="ornement" style={{ animationDelay: `${-((s * 5 + k) % 7) * .45}s` }}>{ORNEMENTS[fete](s * 5 + k)}</g>
            </g>
          ))}
        </svg>
      ))}
    </div>
  )
}
// Petit chapeau posé sur le monogramme EM
export function Chapeau() {
  const dessin = {
    noel: <><path d="M6 30 C8 12 24 2 40 8 C50 12 52 22 50 28 C46 22 42 18 38 17 L42 31Z" fill="#d7263d" /><rect x="2" y="27" width="44" height="9" rx="4.5" fill="#fff" stroke="#d9d2ee" /><circle cx="50" cy="30" r="5.5" fill="#fff" stroke="#d9d2ee" /></>,
    'nouvel-an': <><path d="M25 2 L40 35 H10Z" fill="#5b3bff" /><path d="M20.5 12 L31 15 M16 22 L35.5 26" stroke="#ffd75e" strokeWidth="3" /><circle cx="25" cy="3" r="4" fill="#ffd75e" /><rect x="8" y="32" width="34" height="4" rx="2" fill="#ffd75e" /></>,
    halloween: <><path d="M12 31 C18 20 20 8 34 2 C32 8 34 20 38 31Z" fill="#33224f" /><path d="M13.5 28 L15.5 23 H35.5 L37.2 28Z" fill="#ff8f1f" /><ellipse cx="25" cy="32" rx="24" ry="4.5" fill="#33224f" /></>,
  }[fete]
  return dessin ? <svg aria-hidden="true" viewBox="0 0 56 40" className="absolute -left-2 -top-2 w-8 -rotate-[24deg] drop-shadow">{dessin}</svg> : null
}
const Renne = ({ x }) => (
  <g transform={`translate(${x} 0)`} fill="#8a5a35" stroke="#8a5a35" strokeLinecap="round">
    <ellipse cx="16" cy="28" rx="12" ry="6" stroke="none" /><path d="M25 26 L32 15" strokeWidth="6" /><ellipse cx="35" cy="13" rx="6" ry="3.8" stroke="none" />
    <path d="M8 32 L2 40 M12 33 L9 42 M22 33 L29 39 M25 31 L34 35" strokeWidth="2.4" fill="none" />
    <path d="M32 10 L29 2 M30.5 6 L26 4 M34 9 L35 1 M34.5 5 L39 2" stroke="#5e3a1e" strokeWidth="1.6" fill="none" /><circle cx="41" cy="13" r="2" fill="#e63946" stroke="none" />
  </g>
)
const Traineau = () => (
  <svg viewBox="0 0 230 62" className="w-52 md:w-72">
    <path d="M70 30 C100 38 130 26 200 27" stroke={OR} strokeWidth="1.4" fill="none" />
    <Renne x={118} /><Renne x={172} />
    <path d="M12 22 C10 10 24 10 26 24" fill="#7a4a21" /><circle cx="20" cy="17" r="11" fill="#9b6a3c" />
    <path d="M36 34 C34 16 58 16 58 34Z" fill="#d7263d" /><circle cx="48" cy="14" r="7" fill="#f0c09a" /><path d="M41 15 C42 27 56 27 55 15 C52 18 44 18 41 15Z" fill="#fff" />
    <path d="M40 11 C42 2 52 1 60 6 C56 6 55 8 56 11Z" fill="#d7263d" /><rect x="39" y="9" width="18" height="3.6" rx="1.8" fill="#fff" /><circle cx="60" cy="6.5" r="2.6" fill="#fff" />
    <path d="M55 24 L68 29" stroke="#d7263d" strokeWidth="5" strokeLinecap="round" />
    <path d="M6 26 C10 34 20 30 34 32 H64 C72 32 74 26 78 24 C78 40 72 48 58 48 H22 C10 48 6 38 6 26Z" fill="#a3172c" /><path d="M8 31 C14 37 22 34 34 35 H66" stroke={OR} strokeWidth="2" fill="none" />
    <path d="M8 56 H70 C80 56 84 50 80 46 M22 48 V56 M58 48 V56" stroke={OR} strokeWidth="2.6" fill="none" strokeLinecap="round" />
  </svg>
)
// Visiteur : le Père Noël traverse le ciel, un fantôme flotte à Halloween
function Visiteur() {
  if (fete === 'noel') return (
    <motion.div className="absolute left-0 top-[15vh]" initial={{ x: '-320px' }} animate={{ x: ['-320px', '105vw'], y: [40, -10, 30, -20], rotate: [-4, 2, -3, 1] }}
      transition={{ duration: 13, delay: 5, repeat: Infinity, repeatDelay: 14, ease: 'linear' }}><Traineau /></motion.div>
  )
  if (fete === 'halloween') return (
    <motion.div className="absolute right-0 top-[20vh]" initial={{ x: '110px' }} animate={{ x: ['110px', '-105vw'], y: [0, 40, -20, 30, 0] }}
      transition={{ duration: 18, delay: 5, repeat: Infinity, repeatDelay: 9, ease: 'linear' }}><svg viewBox="-10 -12 20 24" className="w-16 opacity-90 md:w-20"><Fantome /></svg></motion.div>
  )
  return null
}
export default function Fetes() {
  const cv = useRef(), reduit = useReducedMotion()
  useEffect(() => {
    if (!fete || reduit) return
    const c = cv.current, x = c.getContext('2d'), R = Math.random
    let raf, prochain = performance.now() + 4200, avant = 0, eclats = []
    const taille = () => { c.width = innerWidth; c.height = innerHeight }
    taille(); addEventListener('resize', taille)
    const n = Math.round(Math.min(innerWidth / 1400, 1) * { noel: 70, 'nouvel-an': 34, halloween: 13, 'saint-valentin': 24, independance: 38 }[fete]) + 6
    const ps = Array.from({ length: n }, () => ({ x: R() * innerWidth, y: R() * innerHeight, s: R(), a: R() * 6.28, k: (R() * 99) | 0 }))
    const chemins = { coeur: new Path2D(COEUR), chauve: new Path2D(CHAUVE) }
    const pal = { 'nouvel-an': [OR, '#5b3bff', '#9fe3c8', '#ffd75e'], independance: IVOIRE, 'saint-valentin': ['#e0245e', '#8b78ff', '#ff7aa2'] }[fete]
    const boucle = (t) => {
      raf = requestAnimationFrame(boucle)
      const dt = Math.min((t - avant) / 16.7, 3); avant = t
      const W = c.width, H = c.height, nuit = document.documentElement.classList.contains('dark')
      x.clearRect(0, 0, W, H)
      for (const p of ps) {
        p.a += .02 * dt
        x.save()
        if (fete === 'noel') {
          p.y += (.5 + p.s * 1.1) * dt; p.x += Math.sin(p.a) * .4 * dt
          x.globalAlpha = .45 + p.s * .5; x.fillStyle = nuit ? '#fff' : '#a9b8f2'; x.beginPath(); x.arc(p.x, p.y, 1.5 + p.s * 3, 0, 6.283); x.fill()
        } else if (fete === 'halloween') {
          p.x += (.7 + p.s * 1.3) * dt; p.y += Math.sin(p.a * 2) * .7 * dt
          x.translate(p.x, p.y); const e = .6 + p.s * .7; x.scale(e, e * (.65 + .35 * Math.sin(p.a * 9)))
          x.globalAlpha = .55; x.fillStyle = nuit ? '#b79cff' : '#3b2a5c'; x.fill(chemins.chauve)
        } else if (fete === 'saint-valentin') {
          p.y -= (.4 + p.s * .7) * dt; p.x += Math.sin(p.a) * .5 * dt
          x.translate(p.x, p.y); x.scale(.8 + p.s, .8 + p.s); x.globalAlpha = .5; x.fillStyle = pal[p.k % 3]; x.fill(chemins.coeur)
        } else {
          p.y += (.6 + p.s) * dt; p.x += Math.sin(p.a) * .6 * dt
          x.translate(p.x, p.y); x.rotate(p.a + p.k); x.scale(1, Math.cos(p.a * 2)); x.globalAlpha = .8; x.fillStyle = pal[p.k % pal.length]; x.fillRect(-4, -2.5, 8, 5)
          if (x.fillStyle === '#ffffff') { x.strokeStyle = '#b9b0d6'; x.lineWidth = .6; x.strokeRect(-4, -2.5, 8, 5) }
        }
        x.restore()
        if (p.y > H + 15) { p.y = -15; p.x = R() * W } else if (p.y < -20) { p.y = H + 15; p.x = R() * W }
        if (p.x > W + 20) p.x = -20; else if (p.x < -25) p.x = W + 15
      }
      // 🎆 Feux d'artifice du Nouvel An
      if (fete === 'nouvel-an') {
        if (t > prochain) {
          prochain = t + 1800 + R() * 1800
          const cx = W * (.1 + R() * .8), cy = H * (.14 + R() * .3), col = pal[(R() * pal.length) | 0], f = 2.4 + R() * 1.8
          for (let i = 0; i < 54; i++) { const a = (i / 54) * 6.283, v = f * (.55 + (i % 3) * .25); eclats.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, col: i % 3 ? col : OR }) }
        }
        eclats = eclats.filter((e) => e.l > 0)
        x.lineWidth = 2; x.lineCap = 'round'
        for (const e of eclats) {
          e.x += e.vx * dt; e.y += e.vy * dt; e.vx *= .98 ** dt; e.vy = e.vy * .98 ** dt + .025 * dt; e.l -= .012 * dt
          x.globalAlpha = Math.max(e.l, 0); x.strokeStyle = e.col; x.beginPath(); x.moveTo(e.x, e.y); x.lineTo(e.x - e.vx * 4, e.y - e.vy * 4); x.stroke()
        }
        x.globalAlpha = 1
      }
    }
    raf = requestAnimationFrame(boucle)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', taille) }
  }, [reduit])
  if (!fete || reduit) return null // la guirlande et le message restent, sans mouvement
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden"><canvas ref={cv} className="absolute inset-0" /><Visiteur /></div>
}
