const express = require('express');
const fs = require('fs');
const path = require('path');

function kreirajApp(datoteka = path.join(__dirname, 'imenik.txt')) {
    const app = express();
    app.use(express.urlencoded({ extended: true }));

    app.get('/unos', function (req, res) {
        res.sendFile(path.join(__dirname, 'forma.html'));
    });

    // Tekst iz imenika mora se prikazati kao tekst, a ne kao HTML kod.
    function escapeHtml(tekst) {
        return tekst.replace(/[&<>"']/g, znak => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;',
            '"': '&quot;', "'": '&#39;'
        })[znak]);
    }

    app.post('/', function (req, res) {
        const tijelo = req.body || {};
        const polja = ['ime', 'prezime', 'adresa', 'broj_telefona'];
        const vrijednosti = polja.map(p => tijelo[p]);

        // U primjeru iz postavke zarez odvaja kolone, a novi red zapise.
        if (vrijednosti.some(v => typeof v !== 'string' ||
            !v.trim() || /[,\r\n]/.test(v))) {
            return res.status(400).send('Popunite sva polja bez zareza i novih redova.');
        }

        const novaLinija = vrijednosti.map(v => v.trim()).join(',');
        fs.appendFile(datoteka, novaLinija + '\r\n', 'utf8', function (err) {
            if (err) return res.status(500).send('Upis nije uspio.');

            // Tek nakon upisa citamo sve zapise, ukljucujuci upravo dodani.
            fs.readFile(datoteka, 'utf8', function (err, sadrzaj) {
                if (err) return res.status(500).send('Citanje imenika nije uspjelo.');

                const redovi = sadrzaj.split(/\r?\n/)
                    .filter(linija => linija.trim() !== '')
                    .map(linija => '<tr>' + linija.split(',')
                        .map(v => '<td>' + escapeHtml(v) + '</td>').join('') + '</tr>')
                    .join('\n');

                res.send(`<!DOCTYPE html>
<html lang="bs"><head><meta charset="UTF-8"><title>Imenik</title>
<style>body{font-family:Arial,sans-serif;margin:40px auto;max-width:850px;padding:0 16px;color:#222}table{border-collapse:collapse;width:100%;margin:20px 0}th,td{border:1px solid #bbb;padding:12px;text-align:left}th{background:#eee}</style>
</head><body><h1>Telefonski imenik</h1><p>Zapis je uspješno dodan.</p>
<table><thead><tr><th>Ime</th><th>Prezime</th><th>Adresa</th><th>Broj telefona</th></tr></thead>
<tbody>${redovi}</tbody></table><a href="/unos">Dodaj novi zapis</a></body></html>`);
            });
        });
    });
    return app;
}

if (require.main === module) {
    kreirajApp().listen(8080, () => console.log('Zadatak 1: http://localhost:8080/unos'));
}
module.exports = kreirajApp;
