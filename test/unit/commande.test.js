const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande - paiement simule (stub)", () => {

    let lignes;
    let options;

    beforeEach(() => {
        lignes = [{ price: 250, quantity: 2 }];
        options = { ville: "Rabat", codes: [] };
    });

    it("Paiement accepte - statut PAYEE", async () => {

        const paiement = {
            debiter: sinon.stub().resolves({
                ok: true,
                id: "TX001"
            })
        };

        const resultat = await passerCommande(
            lignes, options, paiement
        );

        expect(resultat.statut).to.equal("PAYEE");
        expect(resultat.total).to.equal(535);
        expect(resultat.transaction).to.equal("TX001");

        sinon.assert.calledOnceWithExactly(
            paiement.debiter, 535
        );
    });

    it("Paiement refuse - statut REFUSEE", async () => {

        const paiement = {
            debiter: sinon.stub().resolves({
                ok: false
            })
        };

        const resultat = await passerCommande(
            lignes, options, paiement
        );

        expect(resultat.statut).to.equal("REFUSEE");
        expect(resultat.total).to.equal(535);
    });

});