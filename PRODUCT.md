# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dvije publike, jednako važne:

- Vlasnici firmi i radnji u BiH (alati, oprema, satovi, usluge) koji žele prvi sajt ili web trgovinu. Dolaze po preporuci, preko potpisa "Izradio Hunar" u podnožju mrt.ba i smarttime.ba, preko društvenih mreža, OLX-a i Google pretrage. Većina gleda sa telefona i javlja se na WhatsApp.
- Firme kojima treba sistem: zakazivanje termina, B2B portal za veleprodaju, aplikacija po mjeri. Odluka je veća; traže dokaz da sistem stvarno radi.

Posao posjetioca: procijeniti da li Hunar može napraviti ono što mu treba, povjerovati stvarnom radu i javiti se.

## Product Purpose

Hunar pravi sve na webu za firme u BiH: web stranice, web trgovine (web shop), sisteme za zakazivanje (online rezervacije), B2B portale i integracije (OLX, Ananas, dobavljači). Od 2. 10. 2026. nudi i mobilne aplikacije, SEO optimizaciju, AI chatbotove, redizajn postojećih stranica te održavanje i hosting (odluka vlasnika). Stranica hunar.ba vodi posjetioca do upita (WhatsApp, telefon, kontakt forma). Uspjeh je upit od firme koja je vidjela stvaran rad i povjerovala mu.

Usluge za koje još nema urađenog primjera (mobilne aplikacije) nude se, ali se nigdje ne predstavljaju kao urađen posao. Primjer preuređene postojeće stranice je Pizzeria Toto u Beču (na sajt po odluci vlasnika 27. 12. 2026). Primjeri na stranici su ilustracije, a kao dokaz se pokazuju samo stvarni radovi (mrt.ba, SmartTime, caneras.ba, Pizzeria Toto). Za AI chatbot postoji stvaran primjer: asistent Kobi na mrt.ba.

Naslov početne od 30. 12. 2026. navečer (odluka vlasnika: ponuda mora biti jasna odmah): „Pravimo web stranice, AI asistente i sisteme koji rade umjesto Vas.“

Glavna poruka (odluka vlasnika 30. 12. 2026): „Da Vas kupci nađu i jave Vam se.“ Osnovni paketi od tada uključuju Google profil (za firme koje se s kupcima sreću uživo), link i QR kod za recenzije i brojanje klikova na poziv i WhatsApp. Uz web ide i druga polovina ponude: AI asistent od 699 KM uz 50 KM mjesečno (web shop od 1.290 uz 80, poruke na WhatsAppu i mrežama od 1.990 uz 120) i automatizacije od 390, 690 i 1.490 KM (stranica `/ai-asistent`). Broj kupaca ili prodaje se ne obećava; garantuje se samo ono što je u našim rukama.

Od 30. 12. 2026. (zahtjev vlasnika) nude se i kontrolna tabla s AI iz koje vlasnik firme vodi sav posao (od 1.990 KM), povezivanje s brzom poštom i druge agencijske usluge (reklame, objave za mreže, logo, poslovni mail, obuka). Uz pojedine automatizacije se više ne piše „Radi na mrt.ba“ ni „Po dogovoru“. Tabla nema urađen primjer, pa se prikazuje samo kao ilustracija s izmišljenim podacima.

## Positioning

Ono što lokalna agencija ili freelancer ne mogu iskreno tvrditi:

- Veze koje radi samo bh. trgovina: OLX (oglasi se sami ažuriraju), Ananas feed, uvoz kataloga od dobavljača.
- Sve na jednom mjestu: dizajn, kod, hosting i održavanje u istom studiju, bez prebacivanja s firme na firmu.
- AI u poslu: asistent Kobi na mrt.ba, opisi artikala, automatizacija.
- Mjerena brzina: sajtovi čija se brzina može provjeriti.

## Operating Context

Posjetilac poredi Hunar sa lokalnim agencijama i freelancerima, često na telefonu, često poslije preporuke ili klika na potpis u podnožju klijentovog sajta. Kontakt ide najčešće preko WhatsAppa. Početne cijene su objavljene, a tačan iznos stoji u ponudi.

## Capabilities and Constraints

- Kod: React 18 + Vite 5 + vite-react-ssg, Netlify (objava iz GitHuba `HarunAvdukich/WebStudioH`, grana `main`; pregled za svaki PR). Sadržaj u `src/data.js`; provjera `npm run build && npm test`.
- Stranice: početna, O nama, Usluge, Radovi (+ studija slučaja po projektu), Cijene, Savjeti (blog iz markdowna), Kontakt, Politika privatnosti.
- Domen hunar.ba živ od 29. 9. 2026; mail info@hunar.ba preko ImprovMX.
- Jezik: bosanski, ijekavica. Bez dugih crta (— i –) u tekstu.
- Cijene: početne cijene i paketi su na `/cijene` (`src/stranice/cijene.js`); veće trgovine i sistemi su po dogovoru.
- Plaćanje (odluka vlasnika 21. 12. 2026, na sajtu od 27. 12. 2026): prvih 30% tek kad kupac vidi demo verziju, ostalih 70% na kraju, prije objave. Tekst je u `src/placanje.js`.
- Brzina je dio ponude: početna drži Lighthouse 90+ na telefonu i 100 na računaru (29. 9. 2026). Teške stvari (3D, video) ne smiju usporiti prvi ekran.

## Brand Commitments

- Ime Hunar, logotip "petlja u+n" u smaragdnoj (#0E8A64); vektor se pravi skriptom `hunar_logo.py` u `Documents\Hunar\logo`, nikad ručno. Ostale boje stranice nisu vezane za logotip.
- Stranica govori glasom studija (mi, Hunar), a kupcu se obraća sa "Vi" (odluka vlasnika 30. 9. 2026). Od 27. 12. 2026 stoji da Hunar vodi Harun Avdukić (odluka vlasnika). I dalje bez broja ljudi i bez izmišljenog tima; fotografija samo ako je vlasnik da.
- UPTOS Breza se ne prikazuje nigdje (vlasnik nije zadovoljan tim radom), ni kao rad, ni kao primjer, ni kao recenzija.
- Nijedna brojka ni tvrdnja bez izvora i datuma; brzina uvijek sa uređajem na kojem je izmjerena.

## Evidence on Hand

- mrt.ba (produkcija od 6. 9. 2026): 7.460 artikala, 278 kategorija, 4.453 OLX oglasa (provjereno 29. 9. 2026), odziv servera 52 ms (27. 9. 2026), asistent Kobi, B2B portal b2b.mrt.ba. Stvarne fotografije artikala i snimci ekrana smiju se koristiti.
- SmartTime (smarttime.ba): 542 artikla, od toga 526 ručnih satova (29. 9. 2026), zakazivanje termina. Artikli i snimci ekrana smiju se koristiti.
- urez.ba: vlastita trgovina gravura po mjeri, u izradi (lokalno), bez javnog linka.
- Recenzije mrt.ba, SmartTime i caneras.ba, potpisane nazivom firme.
- Google profil: ocjena 5,0 i 3 recenzije (provjereno 27. 12. 2026), prepisane od riječi do riječi u `src/recenzije.js`.
- Logotipi klijenata smiju na stranicu.
- AI generisane scene, 3D i video smiju, ali kao ilustracija, nikad predstavljene kao stvaran snimak. Vidljiva oznaka "Ilustracija (AI)" nije potrebna (vlasnik, 30. 9. 2026); alt tekst slike kaže da je ilustracija, a tekst ne tvrdi da je fotografija.
- Ne postoje: fotografije vlasnika ili tima, nagrade, medijski napisi, pravni podaci firme za objavu (registrovani naziv, ID, adresa). Ne izmišljati ih.

## Product Principles

1. Dokaz ispred obećanja: stvaran rad, stvarni artikli i izmjerene brojke nose stranicu.
2. Jednako uvjerljivo za radnju koja hoće prvi sajt i za firmu koja traži sistem.
3. Govoriti jezikom posla (OLX, pouzeće, dobavljač, zaliha, termin), bez agencijskog žargona.
4. Put do upita je kratak i radi na telefonu, prvenstveno preko WhatsAppa.
5. Iskrenost je dio ponude: ništa što klijent ili kupac ne može provjeriti.
