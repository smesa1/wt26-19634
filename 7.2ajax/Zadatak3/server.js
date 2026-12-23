const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

const katalog = [
    { naziv: 'Laptop Lenovo', kategorija: 'Racunari' },
    { naziv: 'Laptop Dell', kategorija: 'Racunari' },
    { naziv: 'Stolni racunar HP', kategorija: 'Racunari' },
    { naziv: 'Monitor Samsung', kategorija: 'Monitori' },
    { naziv: 'Monitor LG', kategorija: 'Monitori' },
    { naziv: 'Monitor Dell', kategorija: 'Monitori' },
    { naziv: 'Bezicni mis', kategorija: 'Oprema' },
    { naziv: 'Tastatura Logitech', kategorija: 'Oprema' },
    { naziv: 'USB slusalice', kategorija: 'Oprema' }
];

app.get('/api/katalog', (req, res) => {
    const naziv = req.query.naziv ?? '';
    const kategorija = req.query.kategorija ?? 'Sve';

    if (typeof naziv !== 'string' || typeof kategorija !== 'string') {
        return res.status(400).json({ greska: 'Neispravni kriteriji pretrage.' });
    }

    const trazeniNaziv = naziv.trim().toLowerCase();

    const rezultat = katalog.filter(zapis => {
        const odgovaraNaziv = zapis.naziv.toLowerCase().includes(trazeniNaziv);
        const odgovaraKategorija = kategorija === 'Sve' ||
            zapis.kategorija === kategorija;

        return odgovaraNaziv && odgovaraKategorija;
    });

    res.json(rezultat);
});

app.listen(8082, () => console.log('Otvori http://localhost:8082'));
