const express = require('express');
const session = require('express-session');
const path = require('node:path');
const { randomBytes } = require('node:crypto');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(session({
  name: 'wt.primjer2',
  secret: randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: false
}));

app.post('/', (req, res) => {
  const pokusaj = req.body?.pokusaj;
  if (pokusaj === null) {
    req.session.igra = { broj: Math.floor(Math.random() * 100) + 1, preostalo: 10 };
    return res.json({ pokusaj: { poruka: 'Nova igra. Unesi broj od 1 do 100.', broj_pokusaja: 10, zavrsena: false } });
  }

  const igra = req.session.igra;
  if (!igra) {
    return res.status(409).json({
      pokusaj: { poruka: 'Prvo pokreni novu igru.', broj_pokusaja: 0, zavrsena: true }
    });
  }

  if (!Number.isInteger(pokusaj) || pokusaj < 1 || pokusaj > 100) {
    return res.status(400).json({
      pokusaj: { poruka: 'Unesi cijeli broj od 1 do 100.', broj_pokusaja: igra.preostalo, zavrsena: false }
    });
  }

  igra.preostalo--;
  const pogodak = pokusaj === igra.broj;
  const zavrsena = pogodak || igra.preostalo === 0;
  let poruka;
  if (pogodak) poruka = 'Pogodak!';
  else if (zavrsena) poruka = 'Nema više pokušaja.';
  else poruka = pokusaj < igra.broj ? 'Traženi broj je veći.' : 'Traženi broj je manji.';
  if (zavrsena) delete req.session.igra;

  res.json({ pokusaj: { poruka, broj_pokusaja: igra.preostalo, zavrsena } });
});

app.listen(3001, () => console.log('LV 8 Primjer 2: http://localhost:3001'));
