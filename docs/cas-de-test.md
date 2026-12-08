# Cas de test - Panier ArtiShop

Règles de Nadia (PO) : quantité de 1 au stock
(tajine de Safi : 250 MAD, stock 12) ;
livraison selon la ville (Rabat 35 MAD),
offerte dès 1 000 MAD après remise ;
RAMADAN20 retire 20 %.

| ID | Objectif / Description | Données | Résultat attendu |
| --- | --- | --- | --- |
| TC01 | Quantité valide | 1 tajine | Acceptée |
| TC02 | Quantité nulle | 0 tajine | Refusée |
| TC03 | Quantité maximale | 12 tajines | Acceptée |
| TC04 | Dépassement du stock | 13 tajines | Refusée |
| TC05 | Livraison à Rabat | 1 tajine | Total : 285 MAD |
| TC06 | Code promotionnel RAMADAN20 | 1 tajine, Rabat | Total : 235 MAD |
| TC07 | Livraison gratuite | 4 tajines, Rabat | Total : 1000 MAD |
| TC08 | Seuil après remise | 4 tajines, RAMADAN20, Rabat | Total : 835 MAD |
| TC09 | Livraison gratuite après remise | 5 tajines, RAMADAN20, Rabat | Total : 1000 MAD |