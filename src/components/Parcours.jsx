import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { formation, experience, certifications } from '../data/siteData'
import { Titre } from './Reveal'
const BLOCS = [{ nom: 'Formation', liste: formation }, { nom: 'Expérience', liste: experience }, { nom: 'Certifications', liste: certifications }]
export default function Parcours() {
  const [actif, setActif] = useState('Formation')
  const refs = useRef({})
  // L'onglet actif suit le défilement : c'est la dernière partie arrivée sous la bulle
  useEffect(() => {
    const maj = () => {
      const limite = 190 // juste sous la bulle fixe
      const vus = BLOCS.filter(({ nom }) => refs.current[nom]?.getBoundingClientRect().top <= limite)
      setActif((vus.at(-1) || BLOCS[0]).nom)
    }
    maj(); addEventListener('scroll', maj, { passive: true })
    return () => removeEventListener('scroll', maj)
  }, [])
  // Un clic sur la bulle descend directement à la partie choisie, la bulle reste en place
  const aller = (nom) => {
    const el = refs.current[nom]; if (!el) return
    setActif(nom)
    window.__lenis ? window.__lenis.scrollTo(el) : el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  return (
    <section id="parcours" className="mx-auto max-w-6xl px-6 py-24 md:px-12">
      <Titre label="Parcours">Formation, expérience & certifications</Titre>
      {/* 📌 Bulle de choix : reste fixée en haut pendant qu'on fait défiler tout le parcours */}
      <div className="sticky top-24 z-30 mb-10 flex justify-center">
        <div className="flex w-fit rounded-full border border-violet/20 bg-white/80 p-1.5 shadow-lg shadow-violet/10 backdrop-blur-md">
          {BLOCS.map(({ nom }) => (
            <button key={nom} onClick={() => aller(nom)} className={`relative rounded-full px-3.5 py-2.5 text-sm sm:px-8 transition-colors ${actif === nom ? 'text-white' : 'text-violet'}`}>
              {actif === nom && <motion.span layoutId="pilule" className="absolute inset-0 rounded-full bg-violet" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
              <span className="relative">{nom}</span>
            </button>
          ))}
        </div>
      </div>
      {BLOCS.map(({ nom, liste }) => (
        <div key={nom} ref={(el) => (refs.current[nom] = el)} className="mb-16 scroll-mt-40">
          <h3 className="mb-2 font-titre text-3xl text-violet md:text-4xl">{nom}</h3>
          <ul>
            {liste.map((l) => (
              <motion.li key={l.titre} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .5 }}
                className="grid gap-4 border-b border-violet/15 py-8 md:grid-cols-[1.3fr_.6fr_1.1fr] md:items-center">
                <div>
                  <h4 className="font-titre text-xl font-bold text-texte md:text-2xl">{l.titre}</h4>
                  {l.lieu && <p className="mt-1 font-medium text-rose">{l.lieu}</p>}
                </div>
                <p className="font-titre text-xl text-violet">{l.periode}</p>
                {l.desc && <p className="border-l-2 border-rose pl-5 text-sm leading-relaxed text-texte/80">{l.desc}</p>}
              </motion.li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
