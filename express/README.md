# WT LV7 (1. dio) – Express

Rješenja zadataka 1, 2 i 3 iz postavke laboratorijske vježbe 7.

## Pokretanje

Potrebni su Node.js 18 ili noviji (preporučena podržana LTS verzija) i npm.
U terminalu otvoriti folder `express` i izvršiti:

```bash
npm install
```

Svaki zadatak koristi port 8080. Pokretati samo jedan server odjednom;
za zaustavljanje prethodnog servera koristiti `Ctrl+C`.

## Zadatak 1 – telefonski imenik

```bash
npm run express1
```

Otvoriti http://localhost:8080/unos u pregledniku. Unijeti npr. Ana, Test,
Ulica 1, 061000001 (izmišljeni podaci za testiranje) i kliknuti na dugme
„Dodaj u imenik“. Ponoviti unos za drugi zapis. Očekuje se HTML tabela
koja prikazuje oba zapisa. Datoteka `zadatak1/imenik.txt` sadrži iste zapise.

- GET `/unos` koristi `res.sendFile` za slanje dokumenta `forma.html`.
- HTML forma šalje POST na `/` u x-www-form-urlencoded formatu.
- `express.urlencoded` parsira tijelo, a `req.body` sadrži vrijednosti polja.
- `fs.appendFile` dodaje zapis; u callbacku `fs.readFile` čita sve zapise.
- `res.send` vraća HTML tabelu. `escapeHtml` osigurava da korisnički unos
  ostane tekst. Kao u početnom primjeru zarez odvaja polja; zato je
  dodatno zabranjen zarez i novi red u vrijednostima. Neispravan unos
  vraća 400, a greška datotečnog sistema 500.

## Zadatak 2 – ponude i redoslijed ruta

### Početna implementacija (namjerno pogrešna)

```bash
npm run express2:pogresno
```

Otvoriti GET http://localhost:8080/ponude/izvjestaj u Postmanu.
Očekivani rezultat: HTTP 404, `{"greska":"Ponuda nije pronađena."}`.

Express provjerava rute redom kojim su registrirane. Ruta `/ponude/:id`
odgovara bilo kojem pojedinačnom segmentu iza `/ponude/`, pa `izvjestaj`
postaje `req.params.id`. Funkcija ne nalazi takav ID i šalje 404.
Pošto je odgovor poslan, kasnija ruta za izvještaj nije izvršena.

### Ispravljena implementacija

Zaustaviti server (`Ctrl+C`), zatim:

```bash
npm run express2
```

| GET ruta | Očekivani status | Očekivani JSON |
| --- | --- | --- |
| /ponude/izvjestaj | 200 | `{"ukupanBrojPonuda":4,"ukupnaVrijednost":450}` |
| /ponude/2 | 200 | `{"id":2,"naziv":"Miš","cijena":25}` |
| /ponude/999 | 404 | `{"greska":"Ponuda nije pronađena."}` |

U konačnom rješenju specifična ruta `/ponude/izvjestaj` registrirana je
prije dinamičke `/ponude/:id`. Zbir se računa metodom `reduce`:
50 + 25 + 300 + 75 = 450. Broj ponuda je `ponude.length`.

Alternativno rješenje: promijeniti putanju izvještaja u `/izvjestaj/ponude`
ili `/ponude/izvjestaj/zbirno` kako se više ne bi podudarala s `/ponude/:id`.
Za predaju je odabrano prvo rješenje (promjena redoslijeda), tako da URL
iz postavke ostaje isti. Obje verzije dostupne su u istom server.js fajlu.

## Zadatak 3 – procjena aktivnosti

```bash
npm run express3
```

U Postmanu odabrati POST, URL http://localhost:8080/procjena.

**JSON:** Body → raw → JSON. Unijeti:

```json
{"naziv":"Ucenje","trajanje":15}
```

**Form:** Body → x-www-form-urlencoded. Dodati dva reda:

| Key | Value |
| --- | --- |
| naziv | Ucenje |
| trajanje | 15 |

Očekivani odgovor u oba slučaja: HTTP 200,
`{"naziv":"Ucenje","oznaka":"kratka"}`.

| Trajanje | Očekivani status | Oznaka |
| --- | --- | --- |
| 15 | 200 | kratka |
| 30 | 200 | duga |
| 45 | 200 | duga |
| 0, -5, abc, Infinity, prazno | 400 | poruka greške |

Prag od 30 minuta izabran je jer postavka ne propisuje konkretan prag.
`express.json()` i `express.urlencoded()` omogućavaju čitanje oba formata.
`Number(trajanje)` pretvara tekst u broj, a `Number.isFinite(broj)` i
`broj > 0` provjeravaju da li je vrijednost konačna i pozitivna.
Dodatna provjera sprečava prihvatanje praznog teksta, nizova i logičkih
vrijednosti. Za isti naziv i trajanje vraća se isti JSON.

Dodatno, u pregledniku otvoriti http://localhost:8080/procjena za HTML
formu koja šalje isti POST zahtjev.

## Automatski testovi

```bash
npm test
```

Testovi pokrivaju sva tri zadatka, obje verzije ruta zadatka 2 i oba
formata tijela zahtjeva zadatka 3. Test imenika koristi privremenu datoteku,
ne mijenja stvarni `imenik.txt`. Testovi sami pokreću servere na slobodnim
portovima.

Napomena: kod je sintaksno provjeren pomoću `node --check`. U okruženju
u kojem je rješenje pripremljeno npm registar nije dostupan, pa izvršavanje
HTTP testova treba provjeriti lokalno nakon `npm install`.

## Predaja

Predati folder `express` (izvorni kod, HTML, package.json, package-lock.json
koji generira npm install, README, testove i prazan ili isključivo testni
imenik.txt). Ne dodavati `node_modules` ni stvarne lične podatke u GitHub.
