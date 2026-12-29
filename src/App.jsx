import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import Curseur from './components/Curseur'
import Header from './components/Header'
import Accueil from './components/Accueil'
import APropos from './components/APropos'
import Competences from './components/Competences'
import Projets from './components/Projets'
import Parcours from './components/Parcours'
import Contact from './components/Contact'
import Rideau from './components/Rideau'
import Fetes from './components/Fetes'
import BoutonIntro from './components/BoutonIntro'
export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  // Défilement fluide (désactivé si la personne préfère moins d'animations)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.2, wheelMultiplier: 1.5 }); window.__lenis = lenis
    let raf; const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = null }
  }, [])
  // 🌙 Bouton lune : bascule jour/nuit avec un cercle de lumière qui part du bouton
  const toggle = (e) => {
    const r = e.currentTarget.getBoundingClientRect(), root = document.documentElement
    root.style.setProperty('--x', r.left + r.width / 2 + 'px'); root.style.setProperty('--y', r.top + r.height / 2 + 'px')
    const change = () => {
      const d = !root.classList.contains('dark'); root.classList.toggle('dark', d); setDark(d)
      try { localStorage.setItem('theme', d ? 'dark' : 'light') } catch {}
    }
    document.startViewTransition ? document.startViewTransition(change) : change()
  }
  return (
    <MotionConfig reducedMotion="user">
      <div className="ciel" aria-hidden="true" />
      <Rideau />
      <Curseur />
      <Fetes />
      <Header theme={{ dark, toggle }} />
      <BoutonIntro />
      <main><Accueil /><APropos /><Competences /><Projets /><Parcours /><Contact /></main>
    </MotionConfig>
  )
}