const express = require('express');
const path = require('path');

const PRAG = 30; // minuta; 30 i vise je duga aktivnost

function kreirajApp() {
    const app = express();
    // Oba middleware-a moraju biti prije POST rute.
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Dodatna forma za testiranje kroz obicni preglednik.
    app.get('/procjena', function (req, res) {
        res.sendFile(path.join(__dirname, 'forma.html'));
    });

    app.post('/procjena', function (req, res) {
        const { naziv, trajanje } = req.body || {};
        if (typeof naziv !== 'string' || naziv.trim() === '') {
            return res.status(400).json({ greska: 'Naziv aktivnosti je obavezan.' });
        }
        // JSON moze poslati broj, a HTML forma salje tekst.
        // Ne prihvatamo prazne stringove, null, nizove ili logicke vrijednosti.
        if ((typeof trajanje !== 'number' && typeof trajanje !== 'string') ||
            (typeof trajanje === 'string' && trajanje.trim() === '')) {
            return res.status(400).json({ greska: 'Trajanje mora biti pozitivan i konačan broj.' });
        }
        const broj = Number(trajanje);
        if (!Number.isFinite(broj) || broj <= 0) {
            return res.status(400).json({ greska: 'Trajanje mora biti pozitivan i konačan broj.' });
        }
        res.json({ naziv: naziv.trim(), oznaka: broj < PRAG ? 'kratka' : 'duga' });
    });

    // Neispravan JSON treba imati razumljivu poruku, a ne HTML stranicu greske.
    app.use(function (err, req, res, next) {
        if (err.type === 'entity.parse.failed') {
            return res.status(400).json({ greska: 'Neispravan format tijela zahtjeva.' });
        }
        next(err);
    });
    return app;
}

if (require.main === module) {
    kreirajApp().listen(8080, () => console.log('Zadatak 3: http://localhost:8080/procjena'));
}
module.exports = kreirajApp;
