const forma = document.getElementById('igra');
const polje = document.getElementById('pokusaj');
const pogodi = document.getElementById('pogodi');
const nova = document.getElementById('nova');
const poruka = document.getElementById('poruka');
const preostalo = document.getElementById('preostalo');
let zavrsena = true;

function posalji(pokusaj) {
  pogodi.disabled = true;
  polje.disabled = true;
  nova.disabled = true;

  const ajax = new XMLHttpRequest();
  ajax.open('POST', '/', true);
  ajax.setRequestHeader('Content-Type', 'application/json');
  ajax.responseType = 'json';
  ajax.timeout = 5000;
  ajax.onloadend = () => {
    const ishod = ajax.response?.pokusaj;
    if (ishod) {
      poruka.textContent = ishod.poruka;
      preostalo.textContent = ishod.broj_pokusaja;
      zavrsena = ishod.zavrsena;
    } else {
      poruka.textContent = 'Greška pri slanju zahtjeva.';
    }
    pogodi.disabled = zavrsena;
    polje.disabled = zavrsena;
    nova.disabled = false;
  };
  ajax.send(JSON.stringify({ pokusaj }));
}

forma.addEventListener('submit', dogadjaj => {
  dogadjaj.preventDefault();
  posalji(Number(polje.value));
});

nova.addEventListener('click', () => {
  polje.value = '';
  posalji(null);
});

posalji(null);
