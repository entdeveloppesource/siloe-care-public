# Commerce Toolkit

Un ensemble d'outils libres et hors ligne pour les petits e-commerçants, avec exemples fictifs. Ce projet public ne contient ni données opérationnelles d'une entreprise ni intégration à une boutique.

## Démarrage

1. Télécharger le dépôt (Code > Download ZIP), puis décompresser.
2. Ouvrir `index.html` dans un navigateur moderne ; conserver `toolkit.js` à côté.
3. Saisir vos propres hypothèses dans le navigateur. Les calculs restent locaux. Aucune API, compte, dépendance externe ou installation requis.

## Fonctions

- Contribution unitaire : recettes nettes HT moins coûts variables et coût d'acquisition ; seuil de couverture des charges fixes (uniquement si contribution positive).
- CAC : dépenses publicitaires / nouveaux clients attribués ; ROAS : ventes attribuées HT / dépenses publicitaires. Ces ratios ne sont pas un bénéfice et ne prouvent pas la causalité.
- Stock : point de commande = demande moyenne × (délai + sécurité), arrondi au supérieur. Position = stock disponible + entrées confirmées. La quantité proposée vise le seuil augmenté d'une couverture supplémentaire. Contrôler aussi le stock physique, les dates de réception et les minima de commande.
- Analyse par lot : format CSV simple à point-virgule, sans guillemets ni champ multiligne, SKU unique, nombres positifs ou nuls (virgule décimale acceptée). Voir `inventory.csv`.

## Shopify

Voir `SHOPIFY.md` pour adapter des exports agrégés de stock et effectuer les contrôles avant réapprovisionnement. Aucun accès à votre compte Shopify, aucune synchronisation ni commande automatique.

## Tests

Avec Node.js : `node toolkit.test.js`. Les neuf tests couvrent les calculs, les valeurs nulles, les entrées invalides et le rapport de stock. Les estimations ne sont pas une comptabilité, une prévision garantie ou un conseil financier.

## Contribuer

Voir [CONTRIBUTING.md](CONTRIBUTING.md). Les contributions utiles, réelles et testables sont bienvenues. N'incluez jamais de données propriétaires, de jetons, d'informations personnelles ou de vrais exports de clients.

Licence MIT, uniquement pour le code et la documentation de ce dépôt ; aucun droit sur les marques ou les actifs externes.
