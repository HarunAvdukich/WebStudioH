---
title: "Uvoz kataloga proizvoda od dobavljača u web shop: šta zaista treba"
seoTitle: "Uvoz kataloga proizvoda u web shop: CSV, XML, API"
date: "2026-10-01"
updated: "2027-01-01"
excerpt: "Kako se katalog proizvoda automatski uvozi u web shop: koraci, podaci koje tražite od dobavljača i šta uvoz smije mijenjati sam. Iz prakse sa mrt.ba."
pitanje: "Kako uvesti katalog proizvoda?"
odgovor: "CSV, XML ili API se svede na isti oblik i upiše u shop."
ukratko: "Podaci dobavljača (CSV, Excel, XML ili API) svedu se na isti oblik i automatski upišu u trgovinu. | Prvi uvoz napravi artikle, a svaki sljedeći mijenja samo ono što dopustite, najčešće cijenu i zalihu. | Naziv, opis i slike uređujete Vi, i to ostaje i poslije sljedećeg uvoza. | Od dobavljača prvo tražite dvadesetak redova kataloga, sa šifrom, cijenom i zalihom."
---

Uvoz kataloga proizvoda u web shop znači da se podaci dobavljača (CSV ili Excel tabela, XML feed, API ili njegova stranica) svedu na isti oblik i automatski upišu u trgovinu: naziv, kategorija, cijena, zaliha, slike i barkod. Prvi uvoz pravi artikle, a svaki sljedeći mijenja samo ono što ste dopustili, najčešće cijenu i zalihu.

Kod [mrt.ba](/radovi/mrt) katalog je 1. 1. 2027. imao 11.876 artikala u 303 kategorije. Ručni unos tolikog kataloga bi trajao mjesecima, a cijene bi zastarjele prije nego što se završi. U praksi svaki dobavljač šalje podatke na svoj način, i tu nastaje većina problema.

Ovdje je kako se uvozi jedan katalog. Ako robu uzimate od više dobavljača i isti artikal ima više njih, pročitajte i [web shop sa više dobavljača](/savjeti/web-shop-sa-vise-dobavljaca).

<figure class="tel-par">
<img src="/radovi/mrt-pocetna-artikli.webp" width="780" height="1688" alt="Motorne pile na mrt.ba sa cijenom, zalihom i garancijom, snimak ekrana telefona" loading="lazy" decoding="async">
<img src="/radovi/mrt-artikal.webp" width="780" height="1688" alt="Stranica kosilice Stiga na mrt.ba, snimak ekrana telefona" loading="lazy" decoding="async">
<figcaption>Artikli na mrt.ba, na početnoj i na svojoj stranici. Snimljeno 19. 11. i 29. 9. 2026.</figcaption>
</figure>

## Automatski uvoz proizvoda u web shop, korak po korak

1. **Tražite uzorak.** Dvadesetak redova iz kataloga pokaže više nego opis: vidi se koja polja su prazna i kako su pisane cijene.
2. **Povežite kategorije.** Dobavljačeva kategorija se jednom poveže sa Vašom. Nova, nepoznata kategorija čeka odluku i ne objavljuje se sama.
3. **Odredite ko mijenja koje polje.** Cijena i zaliha dolaze od dobavljača, a naziv, opis i slike uređujete Vi.
4. **Probni uvoz.** Mali broj artikala, na probnom sajtu, uz ručnu provjeru cijene, slike i barkoda.
5. **Cijeli katalog.** Tek kad proba prođe, uz sigurnosnu kopiju trgovine.
6. **Redovno ažuriranje.** Uvoz se ponavlja sam i javlja ono što nije mogao obraditi.

[[crtez:uvoz]]

## Koje podatke tražiti od dobavljača

| Podatak | Treba li | Na šta paziti |
|---|---|---|
| Dobavljačeva šifra | Obavezno | Mora ostati ista kroz vrijeme, jer se po njoj artikal nađe pri sljedećem uvozu |
| Naziv i kategorija | Obavezno | Interne skraćenice koje kupac ne razumije |
| Cijena | Obavezno | Da li je sa PDV-om ili bez, i da li je nabavna ili preporučena |
| Zaliha | Obavezno | Broj ili barem „ima“ i „nema“ |
| Slike | Obavezno za objavu | Veličina, pozadina i pravo da ih koristite |
| EAN barkod | Poželjno | Kontrolna cifra; prazno polje je bolje od pogrešnog |
| Karakteristike | Poželjno | Ista jedinica svuda, na primjer cm, W ili kg |

## Odakle podaci dolaze

Kod mrt.ba imamo više vrsta izvora:

- **API dobavljača.** Najbolji slučaj: podaci dolaze u stalnom obliku i mogu se ponovo povući.
- **Dobavljačeva web stranica.** Kad API ne postoji, podaci se čitaju sa stranica artikala.
- **Spisak koji dobavljač pošalje.** Tabela ili izvoz iz njegovog programa.

Svaki izvor treba svesti na isti oblik: naziv, kategorija, cijena, zaliha, slike, karakteristike i EAN barkod. Tek onda ide u trgovinu.

Jedna zamka sa API-jem: dobavljačev API može biti iza zaštite koja propušta preglednik, a odbija poziv sa servera. Tada automatski uvoz ne radi dok dobavljač taj dio ne otvori, pa to vrijedi pitati na samom početku.

## Šifre: vlastite, ne dobavljačeve

Svaki artikal na mrt.ba dobije šifru prodavnice, npr. MR-000001. Dobavljačeva šifra se čuva odvojeno, skrivena u administraciji, i služi da se pri sljedećem uvozu zna koji je to artikal.

Dvije koristi:

- Kupci i konkurencija sa stranice ne vide od koga se roba nabavlja.
- Cijeli katalog ima jednu vrstu šifre, bez obzira od kog je dobavljača artikal.

## Barkodovi: samo provjereni

EAN barkod je univerzalan i kupci po njemu traže artikal. Na mrt.ba se može tražiti po barkodu sa kutije. Zato barkod mora biti tačan:

- Barkod koji ne prolazi kontrolnu cifru se ne upisuje.
- Barkod se ne izmišlja iz naziva ili šifre.
- Barkod sa vanjske ambalaže nije barkod pojedinačnog artikla.

Iz prakse: jedan dobavljač je za 1.457 artikala poslao prazno polje za barkod. Tim artiklima barkod ostaje prazan dok ga stvarni izvor ne dostavi.

## Slike: najviše posla

Dobavljači šalju slike u različitim oblicima. Kod mrt.ba smo imali tri problema odjednom:

- jedan izvor je slao široke snimke (3:2), koji su u kartici artikla izgledali kao traka,
- drugi je imao sivu studijsku pozadinu, pa je kartica bila siva,
- treći je imao proizvod preko cijele slike, bez razmaka do ivice.

Rješenje je bilo da svaka slika postane kvadrat na bijeloj pozadini, sa proizvodom na istom udjelu kadra. Katalog tako izgleda kao jedna trgovina, a ne kao pet spojenih.

Druga zamka: kad slika ne postoji, jedan dobavljač ne vrati grešku, nego svoj logo. Uvoz koji to ne prepozna stavi tuđi logo na artikal. Zato se slika provjerava po sadržaju, ne samo po tome da li je stigla.

## Opisi: vlastiti, ne prepisani

Dobavljačev opis ima svaki preprodavac tog artikla. Google ne vidi razlog da baš Vašu stranicu pokaže prvu kad je tekst isti kao na deset drugih.

Zato kod mrt.ba uvoz ne prepisuje opis svaki dan. Dobavljačev opis je početak, a vlasnik ga mijenja svojim tekstom, sam ili uz AI. Ono što vlasnik napiše ostaje i poslije sljedećeg uvoza.

Isto važi za adrese stranica. Kod jednog dobavljača su adrese artikala bile pisane ekavicom, pa smo ih napravili iz naziva u trgovini. Stare adrese vode na nove, da se ništa ne izgubi.

## Cijene i zalihe

Cijene i zalihe se mijenjaju najčešće, i za njih uvoz ima najviše smisla. Prije nego što se uključi automatika, treba dogovoriti:

- da li se dobavljačeva cijena prenosi direktno ili uz Vašu maržu,
- šta se dešava sa akcijskom cijenom,
- šta artikal pokazuje kad dobavljač nema zalihe.

## Kad se uvoz pokrene ponovo

Ponovni uvoz je trenutak kad se griješi. Uvoz mora artikal prvo naći po izvoru i dobavljačevoj šifri, pa tek onda odlučiti da li je nov. Inače nastanu duplikati, ili se prepiše ono što je vlasnik ručno sredio.

Isto pravilo važi i za veze dalje, na OLX i Ananas: uvoz sam ne treba da šalje stotine novih oglasa, jer [OLX prima najviše 350 novih oglasa dnevno](/savjeti/povezivanje-web-shopa-sa-olx-om).

## Česta pitanja

### Može li uvoz raditi sam svaki dan?

Za cijene i zalihe može, ako dobavljač ima stalan izvor podataka. Za opise i slike ne preporučujemo, jer bi prepisali ono što ste sami uredili.

### Može li se uvoz raditi iz Excel tabele?

Može. Tabela se sačuva kao CSV i uveze po istim pravilima. Razlika je u tome što je neko mora poslati svaki put, pa cijene i zalihe nisu ažurne kao kod API-ja ili feeda.

### Kako se katalog proizvoda uveze u web shop?

Najprije se podaci dobavljača svedu na isti oblik (naziv, kategorija, cijena, zaliha, slike, barkod), pa se uvoze u WooCommerce po dobavljačevoj šifri, da ponovni uvoz ne pravi duplikate. Cijeli postupak je opisan gore, a [za veće kataloge pišite nam](/kontakt).

### Šta ako dobavljač nema ni API ni tabelu?

Tada se podaci čitaju sa njegove web stranice. Radi, ali treba više provjere, jer se stranica može promijeniti bez najave.

### Koliko artikala trgovina može imati?

mrt.ba ima preko 7.400 artikala na WordPressu i WooCommerceu. Uz dobro postavljen keš i bazu to radi brzo, a kod mrt.ba je server 27. 9. 2026. odgovarao za 52 ms.

## Imate dobavljače i hiljade artikala?

Uvoz od dobavljača ulazi u paket Web shop Plus, od 1.799 KM (stanje 27. 12. 2026, vidi [Cijene](/cijene)). Šta još ulazi piše na stranici [izrada web shopa](/izrada-web-shopa). Pogledajte [kako smo to riješili za mrt.ba](/radovi/mrt) ili nam [pišite](/kontakt) koje dobavljače imate i u kom obliku Vam šalju podatke.
