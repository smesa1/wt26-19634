const express = require('express');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/sala', (req, res) => {
    res.json({ naziv: 'Sala A', slobodnaMjesta: 12 });
});

app.get('/api/oprema', (req, res) => {
    res.json({ naziv: 'Projektori', dostupnoKomada: 4 });
});

app.listen(8081, () => console.log('Otvori http://localhost:8081'));
