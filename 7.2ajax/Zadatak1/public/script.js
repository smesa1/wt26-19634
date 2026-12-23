const linkovi = document.querySelectorAll('nav a');
const sadrzaj = document.getElementById('sadrzaj');
let posljednjiZahtjev = 0;

function ucitaj(link) {
    const brojZahtjeva = ++posljednjiZahtjev;
    linkovi.forEach(a => a.classList.toggle('aktivna', a === link));
    sadrzaj.textContent = 'Učitavanje...';

    const ajax = new XMLHttpRequest();
    ajax.open('GET', link.getAttribute('href'), true);
    ajax.timeout = 10000;

    // Zakašnjeli odgovor prethodne kartice ne smije prepisati novu.
    function prikaziGresku(poruka) {
        if (brojZahtjeva === posljednjiZahtjev) sadrzaj.textContent = poruka;
    }

    ajax.onload = function () {
        if (brojZahtjeva !== posljednjiZahtjev) return;
        if (ajax.status === 200) sadrzaj.innerHTML = ajax.responseText;
        else prikaziGresku('Greška pri učitavanju: HTTP ' + ajax.status);
    };
    ajax.onerror = () => prikaziGresku('Greška u komunikaciji sa serverom.');
    ajax.ontimeout = () => prikaziGresku('Zahtjev je trajao predugo.');
    ajax.send();
}

linkovi.forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();
        ucitaj(link);
    });
});

ucitaj(linkovi[0]);
