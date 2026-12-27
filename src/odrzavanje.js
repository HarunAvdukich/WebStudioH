// Održavanje sa hostingom i domenom, ista cijena na svim stranicama (odluka vlasnika 27. 12. 2026).
// Članci u src/content/ imaju iznose upisane u tekst; tests/uskladjeno.test.mjs pazi da su isti.
export const MJESECNO = 50
export const GODISNJE = MJESECNO * 12
export const EUR = Math.round(MJESECNO / 1.95583)

export const odrzavanjeCijena = {
  bs: { mjesecno: `${MJESECNO} KM mjesečno`, godisnje: `${GODISNJE} KM godišnje` },
  en: { mjesecno: `${MJESECNO} KM a month (about €${EUR})`, godisnje: `${GODISNJE} KM a year` },
}
