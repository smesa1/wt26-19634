const express = require('express');
const session = require('express-session');
const path = require('node:path');
const { randomBytes } = require('node:crypto');

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(session({
  name: 'wt.primjer1',
  secret: randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: false
}));
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
  if (!req.session.igra) {
    req.session.igra = { broj: Math.floor(Math.random() * 100) + 1, preostalo: 10 };
  }
  res.render('pogodiBroj', {
    preostalo: req.session.igra.preostalo, poruka: 'Pogodi broj od 1 do 100.', zavrsena: false
  });
});

app.post('/', (req, res) => {
  const igra = req.session.igra;
  if (!igra) {
    return res.status(409).render('pogodiBroj', {
      preostalo: 0, poruka: 'Prvo pokreni novu igru.', zavrsena: true
    });
  }

  const pokusaj = Number(req.body?.pokusaj);
  if (!Number.isInteger(pokusaj) || pokusaj < 1 || pokusaj > 100) {
    return res.status(400).render('pogodiBroj', {
      preostalo: igra.preostalo, poruka: 'Unesi cijeli broj od 1 do 100.', zavrsena: false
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

  res.render('pogodiBroj', { preostalo: igra.preostalo, poruka, zavrsena });
});

app.listen(3000, () => console.log('LV 8 Primjer 1: http://localhost:3000'));
