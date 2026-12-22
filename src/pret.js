/** Prețul final, în bani. Fișier de probă pentru zona protejată. @param {number} pretBani @param {number} reducereProcent */
export function pretFinal(pretBani, reducereProcent) {
  return Math.round(pretBani * (1 - reducereProcent / 100));
}
