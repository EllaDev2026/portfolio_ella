import { rejouerIntro } from '../utils/goTo'
// Bouton « Rejouer l'intro » en bas à droite
export default function BoutonIntro() {
  return <button onClick={rejouerIntro} className="fixed bottom-4 right-4 z-40 rounded-full border border-violet/25 bg-white/60 px-5 py-3 text-sm text-texte backdrop-blur-md transition hover:bg-violet hover:text-white">Rejouer l'intro ✦</button>
}
