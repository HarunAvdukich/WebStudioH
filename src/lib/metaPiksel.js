// Contact je klik na kanal, a Lead uspješno poslan obrazac za kontakt ili skicu.
// Piksel koristi kolačiće, zato se pita za pristanak, i to samo posjetioca koji je došao sa
// Meta reklame (fbclid ili utm_source). Ostali ne vide traku i piksel im se ne učitava.
// Radi samo na hunar.ba, kao i Umami (statistika.js). Provjera: tests/meta-piksel.test.mjs.

export const PIKSEL_ID = '4649944168605500'
export const DOMEN = 'hunar.ba'
const SKRIPTA = 'https://connect.facebook.net/en_US/fbevents.js'
export const KLJUC_PRISTANAK = 'hunar-meta-pristanak' // 'da' ili 'ne', u localStorage
export const KLJUC_REKLAMA = 'hunar-iz-reklame' // '1' u sessionStorage

// Da li je posjetilac došao sa Meta reklame (Facebook ili Instagram).
export function saReklame(search = '') {
  let q
  try {
    q = new URLSearchParams(search)
  } catch {
    return false
  }
  if (q.get('fbclid')) return true
  return /^(facebook|instagram|fb|ig|meta)$/i.test(q.get('utm_source') || '')
}

// Kanal kontakta za link, ili null ako link nije kontakt.
export function kanalKontakta(href = '') {
  if (href.startsWith('https://wa.me/') || href.startsWith('https://api.whatsapp.com/')) return 'WhatsApp'
  if (href.startsWith('viber:')) return 'Viber'
  if (href.startsWith('tel:')) return 'Poziv'
  if (href.startsWith('mailto:')) return 'Mail'
  if (/^https:\/\/(m\.me|(www\.)?messenger\.com)\//.test(href)) return 'Messenger'
  if (/^https:\/\/(ig\.me|(www\.)?instagram\.com)\//.test(href)) return 'Instagram'
  return null
}

const citaj = (sto, kljuc) => {
  try {
    return window[sto].getItem(kljuc)
  } catch {
    return null
  }
}
const pisi = (sto, kljuc, v) => {
  try {
    window[sto].setItem(kljuc, v)
  } catch {
    // privatni režim: odluka važi samo za ovu stranicu
  }
}

export function pristanak() {
  return typeof window === 'undefined' ? null : citaj('localStorage', KLJUC_PRISTANAK)
}

// Da li je ova posjeta došla sa Meta reklame (i na sljedećim stranicama iste posjete).
export function izReklame() {
  if (typeof window === 'undefined') return false
  if (saReklame(window.location.search)) {
    pisi('sessionStorage', KLJUC_REKLAMA, '1')
    return true
  }
  return citaj('sessionStorage', KLJUC_REKLAMA) === '1'
}

// Traka se pokazuje posjetiocu sa reklame (i na sljedećim stranicama iste posjete) dok ne odluči.
export function trebaPitati({ domen = DOMEN } = {}) {
  if (typeof window === 'undefined' || window.location.hostname !== domen) return false
  if (saReklame(window.location.search)) pisi('sessionStorage', KLJUC_REKLAMA, '1')
  return pristanak() === null && citaj('sessionStorage', KLJUC_REKLAMA) === '1'
}

let ucitano = false
function ucitaj() {
  if (ucitano) return
  ucitano = true
  // Isti red čekanja kao Metin isječak koda, samo bez inline skripte (CSP).
  const fbq = function (...a) {
    if (fbq.callMethod) fbq.callMethod(...a)
    else fbq.queue.push(a)
  }
  if (!window.fbq) {
    fbq.push = fbq
    fbq.loaded = true
    fbq.version = '2.0'
    fbq.queue = []
    window.fbq = fbq
    window._fbq = fbq
  }
  const s = document.createElement('script')
  s.async = true
  s.src = SKRIPTA
  document.head.append(s)
  window.fbq('init', PIKSEL_ID)
  window.fbq('track', 'PageView')

  document.addEventListener(
    'click',
    (e) => {
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null
      const kanal = a && kanalKontakta(a.getAttribute('href'))
      if (kanal) window.fbq('track', 'Contact', { content_name: kanal })
    },
    { capture: true, passive: true },
  )
}

// Poziva se pri učitavanju i poslije pristanka: piksel radi samo uz "da" i samo na hunar.ba.
export function pokreniPiksel({ domen = DOMEN } = {}) {
  if (typeof window === 'undefined' || window.location.hostname !== domen) return false
  if (pristanak() !== 'da') return false
  ucitaj()
  return true
}

export function odluci(da) {
  pisi('localStorage', KLJUC_PRISTANAK, da ? 'da' : 'ne')
  if (da) pokreniPiksel()
}

// Nova stranica u istoj posjeti (React Router): PageView, ako piksel radi.
let prvaStranica = true
export function pratiStranicu() {
  if (prvaStranica) {
    prvaStranica = false
    return
  }
  if (ucitano && window.fbq) window.fbq('track', 'PageView')
}

// Bez sadržaja obrasca i bez procjene prihoda od upita.
export function pratiUpit(obrazac) {
  if (!ucitano || pristanak() !== 'da') return
  if (obrazac !== 'kontakt' && obrazac !== 'skica') return
  try {
    window.fbq('track', 'Lead', { content_name: obrazac })
  } catch {
    // Greška analitike ne smije prikazati već poslanu poruku kao neuspješnu.
  }
}
