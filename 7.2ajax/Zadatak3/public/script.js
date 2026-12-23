const forma = document.getElementById('pretraga');
const poljeNaziv = document.getElementById('naziv');
const izborKategorije = document.getElementById('kategorija');
const dugme = document.getElementById('dugme');
const statusPretrage = document.getElementById('status');
const rezultati = document.getElementById('rezultati');

forma.addEventListener('submit', event => {
    event.preventDefault();
    if (dugme.disabled) return;

    const naziv = encodeURIComponent(poljeNaziv.value);
    const kategorija = encodeURIComponent(izborKategorije.value);
    const url = '/api/katalog?naziv=' + naziv + '&kategorija=' + kategorija;

    rezultati.replaceChildren();
    statusPretrage.textContent = 'Učitavanje...';
    dugme.disabled = true;

    const ajax = new XMLHttpRequest();
    ajax.open('GET', url, true);
    ajax.timeout = 10000;

    ajax.onload = function () {
        if (ajax.status !== 200) {
            statusPretrage.textContent = 'Greška pri pretrazi: HTTP ' + ajax.status;
            return;
        }

        try {
            const podaci = JSON.parse(ajax.responseText);
            if (!Array.isArray(podaci) || !podaci.every(zapis =>
                zapis !== null && typeof zapis === 'object' &&
                typeof zapis.naziv === 'string' &&
                typeof zapis.kategorija === 'string')) {
                throw new Error('Neispravan odgovor');
            }

            if (podaci.length === 0) {
                statusPretrage.textContent = 'Nema pronađenih rezultata.';
                return;
            }

            podaci.forEach(zapis => {
                const stavka = document.createElement('li');
                stavka.textContent = zapis.naziv + ' — ' + zapis.kategorija;
                rezultati.appendChild(stavka);
            });

            statusPretrage.textContent = 'Broj pronađenih zapisa: ' + podaci.length;
        } catch (e) {
            statusPretrage.textContent = 'Greška: neispravan odgovor servera.';
        }
    };

    ajax.onerror = () => {
        statusPretrage.textContent = 'Greška u komunikaciji sa serverom.';
    };
    ajax.ontimeout = () => {
        statusPretrage.textContent = 'Zahtjev je trajao predugo.';
    };
    ajax.onabort = () => {
        statusPretrage.textContent = 'Zahtjev je prekinut.';
    };
    ajax.onloadend = () => {
        dugme.disabled = false;
    };

    ajax.send();
});
