import { useState } from 'react'
import { motion } from 'framer-motion'
import { site } from '../data/siteData'
import { Reveal } from './Reveal'
import { goTo, rejouerIntro } from '../utils/goTo'
import { IconeLinkedin, IconeMail } from './Icones'
const S = 'https://cdn.simpleicons.org/'
const reseaux = [
  { n: 'LinkedIn', url: site.liens.linkedin, Svg: IconeLinkedin, couleur: '#0A66C2' },
  { n: 'GitHub', url: site.liens.github, i: S + 'github/181717' },
  { n: 'WhatsApp', url: site.liens.whatsapp, i: S + 'whatsapp/25D366' },
  { n: 'E-mail', url: `mailto:${site.email}`, Svg: IconeMail, couleur: '#EA4335' },
].filter((r) => r.url) // un réseau sans lien n'est pas affiché
const champ = 'w-full rounded-2xl border border-violet/20 bg-white/80 px-5 py-3.5 outline-none transition focus:border-violet focus:ring-4 focus:ring-violet/15'
export default function Contact() {
  const [etat, setEtat] = useState(null) // null | envoi | ok | erreur
  const [secours, setSecours] = useState(null) // liens WhatsApp / e-mail déjà remplis si l'envoi échoue
  const envoyer = async (e) => {
    e.preventDefault()
    const { serviceId, templateId, publicKey } = site.emailjs
    const f = e.target, d = Object.fromEntries(new FormData(f))
    if (d._honey) return // champ invisible : seul un robot le remplit
    setEtat('envoi'); setSecours(null)
    const poster = (url, corps) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(corps) })
    let ok = false
    try {
      if (serviceId && templateId && publicKey) {
        ok = (await poster('https://api.emailjs.com/api/v1.0/email/send', { service_id: serviceId, template_id: templateId, user_id: publicKey,
          template_params: { from_name: d.nom, from_email: d.email, subject: d.objet, message: d.message, reply_to: d.email } })).ok
      } else {
        const r = await poster(site.formEndpoint, { Nom: d.nom, email: d.email, Objet: d.objet, Message: d.message, _subject: `Portfolio : ${d.objet}`, _replyto: d.email, _template: 'table' })
        // FormSubmit répond « success: false » tant que le formulaire n'est pas activé : on ne dit « envoyé » que si c'est vrai
        ok = r.ok && String((await r.json()).success) === 'true'
      }
    } catch { ok = false }
    if (ok) { setEtat('ok'); f.reset(); return }
    const texte = `Bonjour Ella, je suis ${d.nom} (${d.email}).\n${d.objet}\n\n${d.message}`
    setSecours({ whatsapp: `${site.liens.whatsapp}?text=${encodeURIComponent(texte)}`, mail: `mailto:${site.email}?subject=${encodeURIComponent(d.objet)}&body=${encodeURIComponent(texte)}` })
    setEtat('erreur')
  }
  const msg = { envoi: 'Envoi en cours…', ok: 'Message envoyé, merci !', erreur: "Le message n'est pas parti. Envoie-le en un clic, il est déjà écrit :" }[etat]
  return (
    <section id="contact" className="bg-white/40 px-6 pb-10 pt-24 md:px-12">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
        <div>
          <Reveal><p className="mb-3 text-xs uppercase tracking-[.3em] text-violet/70">Contact</p>
            <h2 className="font-titre text-5xl leading-tight text-violet md:text-7xl">Travaillons <em className="text-rose not-italic">ensemble.</em></h2>
            <p className="mt-6 max-w-md text-texte/80">Un projet, un stage, une idée ? Écris-moi, je réponds avec plaisir.</p></Reveal>
          <Reveal delay={.15} className="mt-8 space-y-2 text-texte">
            <p>✉ <a className="hover:text-violet" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p>☎ <a className="hover:text-violet" href={`tel:${site.telephone}`}>{site.telephone}</a></p>
            {site.liens.linkedin && <p>in <a className="hover:text-violet" href={site.liens.linkedin} target="_blank" rel="noreferrer">LinkedIn : {site.linkedinNom}</a></p>}
          </Reveal>
          <Reveal delay={.25} className="mt-8 flex gap-5">
            {reseaux.map((r) => (
              <a key={r.n} href={r.url} target={r.url.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer" aria-label={r.n} className="social group">
                {r.Svg
                  ? <r.Svg cut="var(--color-lavande)" className="h-[34px] w-[34px] text-texte/55 transition duration-300 group-hover:scale-110 group-hover:[color:var(--c)]" style={{ '--c': r.couleur }} />
                  : <img src={r.i} alt={r.n} width="34" height="34" />}
              </a>
            ))}
          </Reveal>
        </div>
        <Reveal delay={.2}>
          <form onSubmit={envoyer} className="space-y-4">
            <input name="nom" required placeholder="Ton nom" className={champ} />
            <input name="email" type="email" required placeholder="Ton adresse e-mail" className={champ} />
            <input name="objet" required placeholder="Objet" className={champ} />
            <textarea name="message" required rows="5" placeholder="Ton message" className={champ} />
            <input name="_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hidden" />
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: .97 }} disabled={etat === 'envoi'}
              className="group flex items-center gap-3 rounded-full bg-violet px-9 py-3.5 text-white shadow-lg shadow-violet/30">
              Envoyer <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
            </motion.button>
            {msg && <p role="status" className="text-sm text-violet">{msg}</p>}
            {secours && (
              <div className="flex flex-wrap gap-3 text-sm">
                <a href={secours.whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-[#128c4b] px-5 py-2.5 !text-white">Envoyer par WhatsApp</a>
                <a href={secours.mail} className="rounded-full border border-violet/40 px-5 py-2.5 text-violet">Envoyer par e-mail</a>
              </div>
            )}
          </form>
        </Reveal>
      </div>
      <div className="mt-16 flex flex-col items-center justify-between gap-3 text-xs tracking-widest text-texte/60 md:flex-row">
        <button onClick={rejouerIntro} className="hover:text-violet">REJOUER L'INTRO ✦</button>
        <p>© {new Date().getFullYear()} {site.nom} · {site.slogan}</p>
        <button onClick={() => goTo('#accueil')} className="hover:text-violet">RETOUR EN HAUT ↑</button>
      </div>
    </section>
  )
}