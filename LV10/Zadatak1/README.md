# LV10 – Sequelize validacija primjera iz LV9 (RegEx)

Ovo je prilagodba datoteke LV9/Zadatak1/zadatak1.js iz poslanog ZIP-a. U njoj nema SQL upita ni Express ruta. Za provjeru usklađenosti s dijelom LV9 o MySQL-u potrebna je njegova postavka.

## Pokretanje

Instaliraj Node.js ako ga nemaš. Raspakuj ZIP, otvori folder Zadatak1 u VS Codeu i u terminalu tog foldera pokreni redom

```sh
npm ci
npm start
```

## Kako radi

1. sequelize.define opisuje model Unos. Oba atributa su tekst jer provjeravamo tačan zapis unesenih znakova.
2. validate.is koristi isti regularni izraz kao u izvornom zadatku. Prvi traži jednu ili više cifara, donju crtu i najmanje dva znaka. Drugi traži dvije cifre, crticu, dvije cifre, crticu i četiri cifre. Zato bi i 31-02-2026 prošao provjeru formata.
3. Unos.build kreira instancu u memoriji. Primjeri a) i b) su nezavisni pa svaki put šaljemo samo vrijednost koju provjeravamo. Oba atributa su opcionalna.
4. await unos.validate() pokreće validaciju. Kada vrijednost prolazi, funkcija provjeri vraća true. Kod ValidationError vraća false. Ostale greške prosljeđuje dalje.
5. Nema upisa u bazu. Paket mysql2 omogućava upotrebu MySQL dijalekta, a same provjere se izvršavaju lokalno bez pokretanja MySQL servera.

## Očekivani ispis

```text
123_ab true
7_abc true
123_a false
abc_12 false
05-09-2026 true
5-9-2026 false
05/09/2026 false
```
