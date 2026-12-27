// Pitanja i odgovori iz dijela "Česta pitanja" (h2, pa h3 pitanje i tekst ispod), za FAQPage.
export function pitanjaIz(html) {
  const dio = html.split(/<h2[^>]*>\s*Česta pitanja\s*<\/h2>/)[1]
  if (!dio) return []
  const gotov = dio.split(/<h2/)[0]
  const cist = (t) => t.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim()
  return [...gotov.matchAll(/<h3[^>]*>(.*?)<\/h3>([\s\S]*?)(?=<h3|$)/g)]
    .map((m) => ({ p: cist(m[1]), o: cist(m[2]) }))
    .filter((x) => x.p && x.o)
}
