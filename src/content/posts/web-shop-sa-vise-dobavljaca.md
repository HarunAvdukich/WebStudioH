---
title: "Web shop sa više dobavljača: kako se povezuje i šta košta"
seoTitle: "Web shop sa više dobavljača: kako se povezuje"
date: "2026-12-13"
updated: "2026-12-28"
excerpt: "Kako web shop dobija artikle, cijene i zalihe od više dobavljača: četiri načina povezivanja, pravila za iste artikle i cijene, i primjer sa mrt.ba."
pitanje: "Kako radi web shop sa više dobavljača?"
odgovor: "Isti artikal spoji barkod, a cijenu bira pravilo."
ukratko: "Podaci svakog dobavljača svedu se na isti oblik, pa trgovina ima jedan katalog. | Dobavljač može slati API, feed ili tabelu. Ako nema ništa od toga, čita se njegova web stranica. | Isti artikal se prepozna po EAN barkodu, a cijenu bira pravilo koje dogovorimo. | Uvoz od dobavljača ulazi u paket Web shop Plus, od 1.799 KM."
---

Web shop sa više dobavljača se povezuje tako što se podaci svakog dobavljača (naziv, cijena, zaliha, slike, EAN barkod) uvezu u isti oblik, pa trgovina iz njih pravi jedan katalog. Način zavisi od toga šta dobavljač ima: API, feed, tabelu ili samo web stranicu. Kod nas osnovni web shop počinje od 899 KM, a uvoz od dobavljača ulazi u paket Plus, od 1.799 KM (stanje 13. 12. 2026, vidi [Cijene](/cijene)).

Primjer iz prakse je [mrt.ba](/radovi/mrt): trgovina u Brčkom koja robu nabavlja od više dobavljača. Na provjeri 2. 11. 2026. imala je 8.714 artikala u 269 kategorija (izvor: javni API trgovine mrt.ba). Ručni unos toga bi trajao mjesecima, a cijene bi zastarjele prije nego se završi.

## Četiri načina da dobavljač pošalje podatke

[[crtez:dobavljaci]]

Prvo pitanje svakom dobavljaču je isto: u kom obliku šaljete katalog? Odgovor određuje koliko je veza pouzdana.

| Način | Kako izgleda | Pouzdanost | Kad se koristi |
|---|---|---|---|
| API | Trgovina sama povlači podatke u stalnom obliku | Najveća | Dobavljač ima API i otvori nam pristup |
| Feed (XML ili CSV) | Dobavljač objavi datoteku na adresi, trgovina je čita | Velika | Dobavljač ima izvoz za preprodavače |
| Tabela (Excel) | Dobavljač pošalje spisak, neko ga mora poslati svaki put | Srednja | Mali dobavljači bez automatike |
| Čitanje sa web stranice | Trgovina čita stranice artikala na dobavljačevom sajtu | Najmanja | Dobavljač nema ništa od gornjeg |

Kod mrt.ba imamo dva od ova četiri: jedan dobavljač daje katalog preko API-ja, a drugi se čita sa njegove web stranice. Čitanje sa stranice radi, ali traži više provjere, jer se stranica može promijeniti bez najave.

Jedna zamka sa API-jem: može biti iza zaštite koja propušta preglednik, a odbija poziv sa servera. Tada automatski uvoz ne radi dok dobavljač taj dio ne otvori. Zato ovo treba pitati na samom početku, ne pred kraj izrade.

## Šta kad dva dobavljača imaju isti artikal

Ovo je razlika između pravog kataloga i spojenih spiskova. Pravila treba odrediti prije prvog uvoza:

- **Isti artikal se prepoznaje po EAN barkodu**, ne po nazivu. Nazivi se razlikuju od dobavljača do dobavljača, a barkod je isti. Zato se barkod koji ne prolazi kontrolnu cifru ne upisuje.
- **Jedan artikal u trgovini, više dobavljača iza njega.** Kupac vidi jednu karticu, a trgovina zna ko sve može isporučiti.
- **Cijena se bira po pravilu**, ne ručno: na primjer najjeftinija ponuda dobavljača koji ima zalihu.
- **Dobavljačeva šifra ostaje skrivena.** Svaki artikal dobije šifru prodavnice (na mrt.ba je to oblik MR-000001), a dobavljačeva se čuva u administraciji. Kupac sa stranice ne vidi od koga se roba nabavlja.

[[crtez:isti-artikal]]

## Cijene i marža

Dobavljač šalje nabavnu cijenu, a trgovina prodaje po svojoj. Prije uključivanja automatike dogovorite tri stvari:

- da li se marža računa kao postotak ili po kategorijama (alat i potrošni materijal obično ne nose istu maržu),
- šta se dešava kad dobavljač pošalje akcijsku cijenu,
- koje cijene se zaokružuju i na šta (na primjer na cijele marke).

Ako se ovo ne dogovori, uvoz će jedne noći postaviti cijenu koja Vas košta novca. Zato preporučujemo da se pri prvom uvozu cijene pregledaju prije objave, a automatsko ažuriranje uključi tek poslije toga.

## Zalihe: šta kupac vidi kad dobavljač nema artikla

Zaliha je podatak koji se mijenja najčešće, i za njega uvoz ima najviše smisla. Treba odlučiti šta artikal prikazuje kad nijedan dobavljač nema zalihu: da se sakrije, da piše "nema na stanju" ili da ostane kupovina uz rok isporuke. Za trgovinu koja prodaje i na OLX-u važi i druga strana: artikal koji nestane kod dobavljača treba nestati i sa oglasa, inače prodajete nešto što nemate. Kako to radi veza sa OLX-om opisali smo u vodiču [Kako povezati web shop sa OLX-om](/savjeti/povezivanje-web-shopa-sa-olx-om).

## Da katalog izgleda kao jedna trgovina

Svaki dobavljač slika i opisuje artikle drugačije. Kad se sve uvuče kako stiže, trgovina izgleda kao pet spojenih. Kod mrt.ba svaka slika postane kvadrat na bijeloj pozadini, a slika koja je zapravo logo dobavljača se prepozna i odbije.

Isto važi za kategorije: kategorija svakog dobavljača se jednom poveže sa Vašom, pa kupac vidi jedno stablo. Kako teče sam uvoz, koja polja tražiti i kako se ponavlja bez duplikata, piše u vodiču [uvoz kataloga proizvoda u web shop](/savjeti/uvoz-artikala-od-dobavljaca).

## Šta košta

| Paket | Početna cijena | Šta ulazi |
|---|---|---|
| Web shop | od 899 KM | Katalog, korpa, pouzeće i uplata na račun, prilagođeno telefonu |
| Web shop Plus | od 1.799 KM | Sve iz osnovnog, plus uvoz artikala od dobavljača, OLX koji se sam ažurira, feed za Ananas, unos artikala od nas, domena i hosting za prvu godinu |
| Trgovina sa više dobavljača i B2B portalom | po dogovoru | Uvoz za svakog dobavljača posebno, po Vašem obimu |

Cijena uvoza zavisi od broja dobavljača i oblika u kom šalju podatke: API je jednostavniji od čitanja web stranice. Zato tačan iznos pišemo u ponudi, poslije pregleda Vaših dobavljača. Prije toga dobijete besplatnu skicu. Pogledajte šta uključuje [izrada web shopa s uvozom od dobavljača](/izrada-web-shopa) ili uporedite pakete u vodiču [Koliko košta web shop u BiH](/savjeti/koliko-kosta-web-shop).

## Šta pripremiti prije razgovora

- spisak dobavljača i za svakog u kom obliku šalje katalog (API, feed, tabela, samo web stranica),
- primjer kataloga od svakog dobavljača, makar 20 redova,
- okvirni broj artikala,
- pravilo marže, ako ga već imate,
- spisak kategorija koje želite u trgovini.

## Česta pitanja

### Mogu li povezati dobavljača koji nema API?

Možete, ako ima feed, tabelu ili barem web stranicu sa artiklima. Podaci se čitaju iz onoga što dobavljač ima. Kod mrt.ba katalog jednog dobavljača dolazi preko API-ja, a drugog sa njegove web stranice, i oba se svode na isti oblik.

### Mogu li cijene i zalihe od dobavljača ažurirati sve same?

Mogu, ako dobavljač ima stalan izvor podataka. Za cijene i zalihe to preporučujemo. Za opise i slike ne preporučujemo automatsko prepisivanje, jer bi prebrisalo ono što ste sami uredili.

### Šta ako dva dobavljača imaju isti artikal?

Artikal se prepoznaje po EAN barkodu i u trgovini ostaje jedna kartica. Pravilo za cijenu (na primjer najjeftiniji dobavljač koji ima zalihu) se dogovori prije prvog uvoza.

### Koliko artikala web shop može imati?

mrt.ba je na provjeri 2. 11. 2026. imao 8.714 artikala na WordPressu i WooCommerceu. Uz dobro postavljen keš i bazu to radi brzo: na mjerenju 27. 9. 2026., kad je katalog imao oko 7.400 artikala, server je odgovarao za 52 ms.

### Koliko košta uvoz od dobavljača?

Web shop sa uvozom od dobavljača je u paketu Plus, od 1.799 KM. Za više dobavljača ili B2B portal cijena je po dogovoru, jer zavisi od oblika u kom dobavljači šalju podatke.

## Imate više dobavljača?

Pogledajte [kako smo to riješili za mrt.ba](/radovi/mrt) ili nam [pišite](/kontakt) koje dobavljače imate i u kom obliku Vam šalju podatke. Skicu Vaše trgovine napravimo besplatno, prije nego išta platite.
