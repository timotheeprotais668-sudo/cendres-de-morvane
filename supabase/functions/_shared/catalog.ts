// Prix en centimes (CHF). Doit correspondre à SHOP dans index.html.
export const CATALOG: Record<string, { name: string; cents: number; once?: boolean }> = {
  pass: { name: "Pacte de la Lune noire (30 jours)", cents: 490 },
  p_nov: { name: "Pack du Novice", cents: 290, once: true },
  p_vei: { name: "Pack du Veilleur", cents: 990 },
  p_sei: { name: "Pack du Seigneur", cents: 2990 },
  g80: { name: "80 gemmes", cents: 99 },
  g500: { name: "500 gemmes", cents: 490 },
  g1200: { name: "1200 gemmes", cents: 990 },
  g2600: { name: "2600 gemmes", cents: 1990 },
  g7000: { name: "7000 gemmes", cents: 4990 },
  te10: { name: "10 éclats ternes", cents: 490 },
  sa1: { name: "1 éclat sanglant", cents: 390 },
  sa5: { name: "5 éclats sanglants", cents: 1790 },
  om20: { name: "20 000 ombres", cents: 190 },
  om100: { name: "100 000 ombres", cents: 690 },
  es100: { name: "100 essences", cents: 290 },
  es500: { name: "500 essences", cents: 990 },
};
export function priceOf(item: string) {
  if (CATALOG[item]) return CATALOG[item];
  const m = /^h([el])_([a-z0-9]{2,24})$/.exec(item); // héros de la semaine
  if (m) return { name: m[1] === "l" ? "Héros légendaire" : "Héros épique", cents: m[1] === "l" ? 2490 : 990 };
  return null;
}
