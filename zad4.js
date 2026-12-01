const brojac = (function () {
    let vrijednost = 0;

    return {
        dodaj: function () {
            vrijednost += 1;
            return vrijednost;
        },

        resetuj: function () {
            vrijednost = 0;
            return vrijednost;
        }
    };
})();

const prikaz = document.getElementById("prikaz");

document.getElementById("dodaj").addEventListener("click", function () {
    prikaz.textContent = brojac.dodaj();
});

document.getElementById("resetuj").addEventListener("click", function () {
    prikaz.textContent = brojac.resetuj();
});