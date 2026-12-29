// 🎉 Les fêtes : le site choisit tout seul ses décorations selon la date du jour.
// Pour changer une période, modifie `periodes` : [mois, jour] du début, puis [mois, jour] de la fin (inclus).
// Pour voir une fête avant la date, ajoute son nom à l'adresse du site : ?fete=noel, ?fete=nouvel-an, ?fete=halloween...
// ⏸️ Décorations en pause : mets true pour les remettre sur le site. (?fete=noel permet toujours de les voir pour les préparer.)
export const fetesActives = false
const annee = (d) => d.getFullYear() + (d.getMonth() === 11 ? 1 : 0)
export const fetes = {
  'nouvel-an': { periodes: [[[12, 28], [12, 31]], [[1, 1], [1, 7]]], message: (d) => (d.getMonth() === 11 ? `Bonnes fêtes ! ${annee(d)} arrive !` : `Bonne et heureuse année ${annee(d)} !`), emoji: '🎆' },
  'saint-valentin': { periodes: [[[2, 10], [2, 14]]], message: () => 'Joyeuse Saint-Valentin !', emoji: '💜' },
  independance: { periodes: [[[8, 5], [8, 8]]], message: () => 'Bonne fête de l’Indépendance, Côte d’Ivoire !', emoji: '🇨🇮' },
  halloween: { periodes: [[[10, 24], [10, 31]]], message: () => 'Joyeux Halloween !', emoji: '🎃' },
  noel: { periodes: [[[12, 1], [12, 27]]], message: () => 'Joyeux Noël !', emoji: '🎅' },
}
export function feteDuJour(d = new Date(), forcee) {
  if (forcee) return fetes[forcee] ? forcee : null
  if (!fetesActives) return null
  const n = (d.getMonth() + 1) * 100 + d.getDate()
  return Object.keys(fetes).find((k) => fetes[k].periodes.some(([a, b]) => n >= a[0] * 100 + a[1] && n <= b[0] * 100 + b[1])) || null
}
export const fete = feteDuJour(new Date(), new URLSearchParams(location.search).get('fete'))
export const messageFete = fete && { emoji: fetes[fete].emoji, texte: fetes[fete].message(new Date()) }
