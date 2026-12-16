const express = require('express');

const ponude = [
    { id: 1, naziv: 'Tastatura', cijena: 50 },
    { id: 2, naziv: 'Miš', cijena: 25 },
    { id: 3, naziv: 'Monitor', cijena: 300 },
    { id: 4, naziv: 'Slušalice', cijena: 75 }
];

function pojedinacnaPonuda(req, res) {
    const ponuda = ponude.find(p => String(p.id) === req.params.id);
    if (!ponuda) {
        return res.status(404).json({ greska: 'Ponuda nije pronađena.' });
    }
    res.json(ponuda);
}

function izvjestaj(req, res) {
    res.json({
        ukupanBrojPonuda: ponude.length,
        ukupnaVrijednost: ponude.reduce((suma, p) => suma + p.cijena, 0)
    });
}

function kreirajApp(pogresanRedoslijed = false) {
    const app = express();

    if (pogresanRedoslijed) {
        // Pocetna implementacija: dinamicka ruta presretne rijec "izvjestaj".
        app.get('/ponude/:id', pojedinacnaPonuda);
        app.get('/ponude/izvjestaj', izvjestaj);
    } else {
        // Konacno rjesenje: specificna ruta mora biti ispred dinamicke.
        app.get('/ponude/izvjestaj', izvjestaj);
        app.get('/ponude/:id', pojedinacnaPonuda);
    }
    return app;
}

if (require.main === module) {
    const pogresno = process.argv.includes('--pogresno');
    kreirajApp(pogresno).listen(8080, () => {
        console.log('Zadatak 2: ' + (pogresno ? 'pocetni pogresni redoslijed' : 'ispravan redoslijed'));
        console.log('http://localhost:8080/ponude/izvjestaj');
    });
}
module.exports = kreirajApp;
