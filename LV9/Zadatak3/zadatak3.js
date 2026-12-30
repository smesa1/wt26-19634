function provjeri() {
    const vrijeme = document.getElementById("vrijeme").value;
    const tekst = document.getElementById("tekst").value;

    // Prvo polje mora sadržavati samo vrijeme u formatu HH:MM.
    const format = /^([01]\d|2[0-3]):[0-5]\d$/;
    const poruka = document.getElementById("poruka");
    if (format.test(vrijeme)) {
        poruka.textContent = "Vrijeme početka je ispravno.";
    } else {
        poruka.textContent = "Neispravno vrijeme. Unesi vrijeme od 00:00 do 23:59.";
    }

    // Razmaci razdvajaju oznake. Provjeravamo svaku cijelu riječ.
    const vremena = tekst.split(/\s+/).filter(rijec => format.test(rijec));
    const rezultat = document.getElementById("rezultat");
    if (vremena.length > 0) {
        rezultat.textContent = "Pronađena vremena: " + vremena.join(", ");
    } else {
        rezultat.textContent = "Nema ispravnih vremenskih oznaka.";
    }
}

document.getElementById("provjeri").addEventListener("click", provjeri);
