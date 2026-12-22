/** @param {unknown} _cerere @param {{ status(cod: number): { json(corp: unknown): void } }} raspuns */
export default function health(_cerere, raspuns) {
  raspuns.status(200).json({ ok: true });
}
