const { Sequelize, DataTypes, ValidationError } = require("sequelize");

// Za lokalnu validaciju Sequelize ne otvara vezu s MySQL serverom.
const sequelize = new Sequelize("lv10", "root", "", {
    dialect: "mysql",
    logging: false
});

const Unos = sequelize.define("Unos", {
    broj: {
        type: DataTypes.STRING,
        validate: {
            is: {
                args: /^\d+_.{2,}$/,
                msg: "Očekujem cifre, donju crtu i najmanje dva znaka."
            }
        }
    },
    datum: {
        // Provjeravamo samo format, bez provjere kalendara.
        type: DataTypes.STRING,
        validate: {
            is: {
                args: /^\d{2}-\d{2}-\d{4}$/,
                msg: "Očekujem datum u formatu dd-mm-yyyy."
            }
        }
    }
}, { timestamps: false });

async function provjeri(podaci) {
    const unos = Unos.build(podaci);
    try {
        await unos.validate();
        return true;
    } catch (greska) {
        if (greska instanceof ValidationError) return false;
        throw greska;
    }
}

async function main() {
    // a) Broj i oznaka
    for (const broj of ["123_ab", "7_abc", "123_a", "abc_12"]) {
        console.log(broj, await provjeri({ broj }));
    }

    // b) Datum
    for (const datum of ["05-09-2026", "5-9-2026", "05/09/2026"]) {
        console.log(datum, await provjeri({ datum }));
    }
}

main().catch(greska => {
    console.error(greska);
    process.exitCode = 1;
});
