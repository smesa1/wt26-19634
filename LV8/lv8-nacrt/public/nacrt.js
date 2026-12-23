const forma = document.getElementById('forma');
const polja = document.getElementById('polja');
const poruka = document.getElementById('poruka');
const naslov = document.getElementById('naslov');
const opis = document.getElementById('opis');
const kategorija = document.getElementById('kategorija');

function zahtjev(metoda, podaci, nakonUspjeha) {
  polja.disabled = true;
  poruka.textContent = 'Obrada zahtjeva…';

  const ajax = new XMLHttpRequest();
  ajax.open(metoda, '/nacrt', true);
  ajax.responseType = 'json';
  ajax.timeout = 5000;
  if (podaci !== null) ajax.setRequestHeader('Content-Type', 'application/json');

  ajax.onloadend = () => {
    const odgovor = ajax.response;
    if (ajax.status >= 200 && ajax.status < 300 && odgovor) {
      nakonUspjeha(odgovor);
    } else {
      poruka.textContent = odgovor?.poruka ?? 'Greška pri komunikaciji sa serverom.';
    }
    polja.disabled = false;
  };
  ajax.send(podaci === null ? null : JSON.stringify(podaci));
}

forma.addEventListener('submit', dogadjaj => {
  dogadjaj.preventDefault();
  zahtjev('POST', { naslov: naslov.value, opis: opis.value, kategorija: kategorija.value },
    odgovor => { poruka.textContent = odgovor.poruka; });
});

document.getElementById('obrisi').addEventListener('click', () => {
  zahtjev('DELETE', null, odgovor => {
    forma.reset();
    poruka.textContent = odgovor.poruka;
  });
});

zahtjev('GET', null, ({ nacrt }) => {
  if (!nacrt) {
    poruka.textContent = 'Nema sačuvanog nacrta.';
    return;
  }
  naslov.value = nacrt.naslov;
  opis.value = nacrt.opis;
  kategorija.value = nacrt.kategorija;
  poruka.textContent = 'Sačuvani nacrt je učitan.';
});
