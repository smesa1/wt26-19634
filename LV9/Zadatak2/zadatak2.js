function maskiraj(tekst, sveCifre) {
    // Grupa 1 čuva slova, grupa 2 posljednje dvije cifre.
    const oznaka = /\[([A-Z]{3})-\d{2}(\d{2})\]/g;

    if (sveCifre) {
        return tekst.replace(oznaka, "[$1-****]");
    }

    return tekst.replace(oznaka, "[$1-**$2]");
}

const biljeska = "Prva [ABC-1234], druga [XYZ-5678], pogrešna [abc-1234].";

console.log("Original:", biljeska);
console.log("Sve cifre:", maskiraj(biljeska, true));
console.log("Prve dvije:", maskiraj(biljeska, false));
