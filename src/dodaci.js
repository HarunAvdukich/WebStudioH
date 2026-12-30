// Iznosi uz izradu, na jednom mjestu (odluke vlasnika 29. 12. 2026):
// - domena 54 KM godišnje; hosting je uz web stranicu uključen, bez doplate;
// - OLX veza ulazi u Web shop Plus, a za postojeći shop se dodaje posebno. Iznos je prijedlog prema
//   tržištu 29. 12. 2026: konektor.imperea.ba 69 do 89 KM mjesečno, integracija.ba 100 do 500 KM
//   mjesečno, oba uz PDV. Naša veza se plaća jednom.
// Članci imaju iznose upisane u tekst; tests/dodaci.test.mjs pazi da su isti.

export const DOMENA = 54
export const OLX_VEZA = 699
export const eur = (km) => Math.round(km / 1.95583)

// AI asistent i automatizacije (vlasnik potvrdio 30. 12. 2026). Uz tržište:
// indigo.ba asistent 500 / 1.000 / 1.950 KM bez PDV-a, blue.ba od 500 KM + 150 KM mjesečno (30. 12. 2026).
// Mjesečni dio pokriva potrošnju modela do tog broja pitanja i dopune znanja.
export const ASISTENT = 699
export const ASISTENT_MJESECNO = 50
export const ASISTENT_PITANJA = 1000
export const ASISTENT_SHOP = 1290
export const ASISTENT_SHOP_MJESECNO = 80
export const ASISTENT_KANALI = 1990
export const ASISTENT_KANALI_MJESECNO = 120
export const ASISTENT_PITANJA_VECI = 3000
export const AUTOMATIZACIJA = 390
export const AUTOMATIZACIJA_AI = 690
export const AUTOMATIZACIJA_NAPREDNA = 1490
// Kontrolna tabla iz koje se vodi cijeli posao.
export const TABLA = 1990

export const domena = {
  bs: `${DOMENA} KM godišnje`,
  en: `${DOMENA} KM a year (about €${eur(DOMENA)})`,
}
export const olxVeza = { bs: `od ${OLX_VEZA} KM`, en: `from ${OLX_VEZA} KM` }

// Prva godina web stranice bez održavanja: izrada i domena.
export const prvaGodina = (km) => km + DOMENA
