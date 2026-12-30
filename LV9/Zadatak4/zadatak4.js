function pretvori(kod) {
    // Grupe redom pamte uvlačenje, inicijalizaciju, uslov, korak i tijelo.
    const petlja = /([ \t]*)\bfor\s*\(([^;]*);([^;]*);([^;]*)\)\s*\{([^{}]*)\}/g;

    return kod.replace(petlja, function (cijela, razmak, pocetak, uslov, korak, tijelo) {
        pocetak = pocetak.trim();
        uslov = uslov.trim() || "1";
        korak = korak.trim();

        // Blok čuva opseg promjenljive deklarisane u zaglavlju for petlje.
        const deklaracija = /^\w+\s+\w+/.test(pocetak);
        const uvod = deklaracija ? razmak + "    " : razmak;
        let rezultat = deklaracija ? razmak + "{\n" : "";

        if (pocetak) rezultat += uvod + pocetak + ";\n";
        rezultat += uvod + "while (" + uslov + ") {\n";

        for (const red of tijelo.trim().split("\n")) {
            if (red.trim()) rezultat += uvod + "    " + red.trim() + "\n";
        }

        if (korak) rezultat += uvod + "    " + korak + ";\n";
        rezultat += uvod + "}";
        if (deklaracija) rezultat += "\n" + razmak + "}";
        return rezultat;
    });
}

document.getElementById("pretvori").addEventListener("click", function () {
    const kod = document.getElementById("ulaz").value;
    document.getElementById("izlaz").value = pretvori(kod);
});
