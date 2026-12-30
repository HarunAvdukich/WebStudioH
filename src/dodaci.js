// Iznosi uz izradu, na jednom mjestu (odluke vlasnika 29. 12. 2026):
// - domena 54 KM godišnje; hosting je uz web stranicu uključen, bez doplate;
// - OLX veza ulazi u Web shop Plus, a za postojeći shop se dodaje posebno. Iznos je prijedlog prema
//   tržištu 29. 12. 2026: konektor.imperea.ba 69 do 89 KM mjesečno, integracija.ba 100 do 500 KM
//   mjesečno, oba uz PDV. Naša veza se plaća jednom.
// Članci imaju iznose upisane u tekst; tests/dodaci.test.mjs pazi da su isti.

export const DOMENA = 54
export const OLX_VEZA = 699
export const eur = (km) => Math.round(km / 1.95583)

// AI asistent i automatizacije (prijedlog 30. 12. 2026, vlasnik potvrđuje prije objave). Mjesečni
// dio asistenta pokriva potrošnju modela do ASISTENT_PITANJA pitanja i dopune znanja.
export const ASISTENT = 499
export const ASISTENT_MJESECNO = 30
export const ASISTENT_PITANJA = 1000
export const AUTOMATIZACIJA = 299

export const domena = {
  bs: `${DOMENA} KM godišnje`,
  en: `${DOMENA} KM a year (about €${eur(DOMENA)})`,
}
export const olxVeza = { bs: `od ${OLX_VEZA} KM`, en: `from ${OLX_VEZA} KM` }

// Prva godina web stranice bez održavanja: izrada i domena.
export const prvaGodina = (km) => km + DOMENA
