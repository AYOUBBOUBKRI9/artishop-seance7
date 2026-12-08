const { expect } = require("chai");
const { calculerTotal, verifierQuantite } = require("../../src/panier");

describe("Panier - Tests unitaires", () => {
    let tajine;

    beforeEach(() => {
        tajine = { price: 250, quantity: 1 };
    });

    it("TC01 - Quantite valide", () => {
        expect(() => verifierQuantite(1, 12))
            .to.not.throw();
    });

    it("TC02 - Quantite nulle", () => {
        expect(() => verifierQuantite(0, 12))
            .to.throw(RangeError);
    });

    it("TC03 - Quantite maximale", () => {
        expect(() => verifierQuantite(12, 12))
            .to.not.throw();
    });

    it("TC04 - Depassement du stock", () => {
        expect(() => verifierQuantite(13, 12))
            .to.throw(RangeError);
    });

    it("TC05 - Livraison a Rabat", () => {
        expect(calculerTotal([tajine], {
            ville: "Rabat"
        })).to.equal(285);
    });

    it("TC06 - Code RAMADAN20", () => {
        expect(calculerTotal([tajine], {
            ville: "Rabat",
            codes: ["RAMADAN20"]
        })).to.equal(235);
    });

    it("TC07 - Livraison gratuite", () => {
        tajine.quantity = 4;
        expect(calculerTotal([tajine], {
            ville: "Rabat"
        })).to.equal(1000);
    });

    it("TC08 - Seuil apres remise", () => {
        tajine.quantity = 4;
        expect(calculerTotal([tajine], {
            ville: "Rabat",
            codes: ["RAMADAN20"]
        })).to.equal(835);
    });

    it("TC09 - Livraison gratuite apres remise", () => {
        tajine.quantity = 5;
        expect(calculerTotal([tajine], {
            ville: "Rabat",
            codes: ["RAMADAN20"]
        })).to.equal(1000);
    });
});
it("RAMADAN20 ne doit être appliqué qu'une seule fois", () => {
    const lignes = [{ price: 250, quantity: 2 }];

    const total = calculerTotal(lignes, {
        ville: "Rabat",
        codes: ["RAMADAN20", "RAMADAN20"]
    });

    expect(total).to.equal(435);
});