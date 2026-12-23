const express = require('express');
const session = require('express-session');
const path = require('node:path');
const { randomBytes } = require('node:crypto');

const app = express();
const kategorije = ['Radionica', 'Predavanje', 'Volontiranje'];
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(session({
  name: 'wt.nacrt',
  secret: randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: false
}));
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => res.render('index', { kategorije }));

app.get('/nacrt', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ nacrt: req.session.nacrt ?? null });
});

app.post('/nacrt', (req, res) => {
  const { naslov, opis, kategorija } = req.body ?? {};
  if (!kategorije.includes(kategorija)) {
    return res.status(400).json({ poruka: 'Odaberi važeću kategoriju.' });
  }
  if (typeof naslov !== 'string' || typeof opis !== 'string') {
    return res.status(400).json({ poruka: 'Naslov i opis moraju biti tekst.' });
  }

  req.session.nacrt = { naslov, opis, kategorija };
  res.json({ poruka: 'Nacrt je sačuvan.' });
});

app.delete('/nacrt', (req, res) => {
  delete req.session.nacrt;
  res.json({ poruka: 'Nacrt je obrisan.' });
});

app.use((greska, req, res, next) => {
  if (greska.type === 'entity.parse.failed') {
    return res.status(400).json({ poruka: 'Podaci moraju biti u ispravnom JSON formatu.' });
  }
  next(greska);
});

app.listen(3002, () => console.log('LV 8 Zadatak 3: http://localhost:3002'));
