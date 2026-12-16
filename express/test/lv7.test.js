const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const app1 = require('../zadatak1/server');
const app2 = require('../zadatak2/server');
const app3 = require('../zadatak3/server');

async function saServerom(app, provjera) {
    const server = await new Promise((resolve, reject) => {
        const s = app.listen(0, '127.0.0.1', () => resolve(s));
        s.once('error', reject);
    });
    try {
        await provjera(`http://127.0.0.1:${server.address().port}`);
    } finally {
        await new Promise((resolve, reject) => {
            server.close(err => err ? reject(err) : resolve());
            server.closeAllConnections?.();
        });
    }
}

function forma(podaci) {
    return { method: 'POST', body: new URLSearchParams(podaci) };
}
function json(podaci) {
    return { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(podaci) };
}

test('Zadatak 1: GET /unos vraca formu, POST / upisuje i prikazuje sve zapise', async () => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'lv7-'));
    const datoteka = path.join(dir, 'imenik.txt');
    try {
        await saServerom(app1(datoteka), async url => {
            const r = await fetch(url + '/unos');
            assert.equal(r.status, 200);
            const html = await r.text();
            for (const polje of ['ime', 'prezime', 'adresa', 'broj_telefona']) {
                assert.ok(html.includes(`name="${polje}"`));
            }
            const prvi = await fetch(url, forma({ ime:'Ana', prezime:'Test', adresa:'Ulica 1', broj_telefona:'061000001' }));
            assert.equal(prvi.status, 200);
            assert.match(prvi.headers.get('content-type'), /text\/html/);
            assert.match(await prvi.text(), /<td>Ana<\/td>/);
            const drugi = await fetch(url, forma({ ime:'Ema', prezime:'Test', adresa:'Ulica 2', broj_telefona:'061000002' }));
            assert.equal(drugi.status, 200);
            const tabela = await drugi.text();
            assert.match(tabela, /<td>Ana<\/td>/);
            assert.match(tabela, /<td>Ema<\/td>/);
            const sadrzaj = await fs.readFile(datoteka, 'utf8');
            assert.equal(sadrzaj, 'Ana,Test,Ulica 1,061000001\r\nEma,Test,Ulica 2,061000002\r\n');
            const neispravan = await fetch(url, forma({ ime:'Ana' }));
            assert.equal(neispravan.status, 400);
        });
    } finally {
        await fs.rm(dir, { recursive: true, force: true });
    }
});

test('Zadatak 2: pocetna implementacija presrece izvjestaj dinamickom rutom', async () => {
    await saServerom(app2(true), async url => {
        const r = await fetch(url + '/ponude/izvjestaj');
        assert.equal(r.status, 404);
        assert.equal((await r.json()).greska, 'Ponuda nije pronađena.');
    });
});

test('Zadatak 2: ispravljen izvjestaj, pojedinacna ponuda i nepostojeca ponuda', async () => {
    await saServerom(app2(), async url => {
        const r = await fetch(url + '/ponude/izvjestaj');
        assert.equal(r.status, 200);
        assert.deepEqual(await r.json(), { ukupanBrojPonuda:4, ukupnaVrijednost:450 });
        const ponuda = await fetch(url + '/ponude/2');
        assert.equal(ponuda.status, 200);
        assert.deepEqual(await ponuda.json(), { id:2, naziv:'Miš', cijena:25 });
        const nema = await fetch(url + '/ponude/999');
        assert.equal(nema.status, 404);
    });
});

test('Zadatak 3: jednaka procjena u JSON i form formatu; prag i validacija', async () => {
    await saServerom(app3(), async url => {
        const ruta = url + '/procjena';
        for (const [trajanje, oznaka] of [[15,'kratka'], [30,'duga'], [45,'duga']]) {
            const podaci = { naziv:'Učenje', trajanje };
            for (const zahtjev of [json(podaci), forma(podaci)]) {
                const r = await fetch(ruta, zahtjev);
                assert.equal(r.status, 200);
                assert.deepEqual(await r.json(), { naziv:'Učenje', oznaka });
            }
        }
        for (const trajanje of [0, -5, 'abc', 'Infinity', '', ' ']) {
            for (const zahtjev of [json({ naziv:'Učenje', trajanje }), forma({ naziv:'Učenje', trajanje })]) {
                const r = await fetch(ruta, zahtjev);
                assert.equal(r.status, 400);
                assert.ok((await r.json()).greska);
            }
        }
        for (const trajanje of [null, true, [], {}]) {
            const r = await fetch(ruta, json({ naziv:'Učenje', trajanje }));
            assert.equal(r.status, 400);
        }
        const bezNaziva = await fetch(ruta, json({ trajanje: 15 }));
        assert.equal(bezNaziva.status, 400);
        const neispravanJson = await fetch(ruta, { method:'POST', headers:{ 'Content-Type':'application/json' }, body:'{' });
        assert.equal(neispravanJson.status, 400);
    });
});
