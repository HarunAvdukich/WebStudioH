// Kako se plaća izrada, isto na svim stranicama i u ponudama (odluka vlasnika 21. 12. 2026):
// prva uplata tek kad kupac vidi demo verziju, ostatak na kraju, prije objave.
export const PRVA = 30
export const OSTATAK = 100 - PRVA

export const placanje = {
  bs: {
    kratko: `Prvih ${PRVA}% plaćate tek kad vidite demo verziju svoje stranice, a ostalih ${OSTATAK}% na kraju, prije objave.`,
    pitanje: 'Kad plaćam izradu?',
    odgovor: `Ništa unaprijed. Skica i ponuda su besplatne. Kad prihvatite ponudu, napravimo demo verziju Vaše stranice na probnom linku. Tek kad je vidite, plaćate prvih ${PRVA}%. Dva kruga izmjena ulaze u cijenu. Ostalih ${OSTATAK}% plaćate na kraju, prije nego što je objavimo.`,
  },
  en: {
    kratko: `You pay the first ${PRVA}% only after you see a demo version of your website, and the remaining ${OSTATAK}% at the end, before it goes live.`,
    pitanje: 'When do I pay for the build?',
    odgovor: `Nothing up front. The sketch and the quote are free. Once you accept the quote, we build a demo version of your website on a test link. Only after you see it do you pay the first ${PRVA}%. Two rounds of changes are included. The remaining ${OSTATAK}% is paid at the end, before the site goes live.`,
  },
}
