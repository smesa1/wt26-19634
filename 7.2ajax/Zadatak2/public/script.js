    const dugme = document.getElementById('osvjezi');

function ucitajResurs(url, elementId, kljucVrijednosti, jedinica, zavrseno) {
    const prikaz = document.getElementById(elementId);
    prikaz.textContent = 'Učitavanje...';

    const ajax = new XMLHttpRequest();
    ajax.open('GET', url, true);
    ajax.timeout = 10000;

    ajax.onload = function () {
        if (ajax.status !== 200) {
            prikaz.textContent = 'Greška: HTTP ' + ajax.status;
            return;
        }
        try {
            const podaci = JSON.parse(ajax.responseText);
            if (typeof podaci.naziv !== 'string' ||
                typeof podaci[kljucVrijednosti] !== 'number') {
                throw new Error('Neočekivan odgovor');
            }
            prikaz.textContent = podaci.naziv + ': ' +
                podaci[kljucVrijednosti] + ' ' + jedinica + ' (uspješno učitano).';
        } catch (e) {
            prikaz.textContent = 'Greška: neispravan odgovor servera.';
        }
    };
    ajax.onerror = () => prikaz.textContent = 'Greška u komunikaciji sa serverom.';
    ajax.ontimeout = () => prikaz.textContent = 'Zahtjev je trajao predugo.';
    ajax.onabort = () => prikaz.textContent = 'Zahtjev je prekinut.';

    // loadend se izvrši nakon uspjeha, HTTP greške, timeouta ili prekida.
    ajax.onloadend = zavrseno;
    ajax.send();
}

// Dva poziva pokreću nezavisne asinhrone zahtjeve.
dugme.addEventListener('click', () => {
    dugme.disabled = true;
    let preostalo = 2;

    function zavrseno() {
        preostalo--;
        if (preostalo === 0) dugme.disabled = false;
    }

    ucitajResurs('/api/sala', 'sala', 'slobodnaMjesta', 'slobodnih mjesta', zavrseno);
    ucitajResurs('/api/oprema', 'oprema', 'dostupnoKomada', 'dostupnih komada', zavrseno);
});
