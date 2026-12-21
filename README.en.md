# Commerce Toolkit — English guide

[Français](README.md)

Free, offline calculators for small online retailers. All examples are fictional. The toolkit does not connect to a store, transmit input data or place orders.

## Quick start

1. Download the repository using **Code → Download ZIP** and extract it.
2. Open `index.html` in a modern browser, keeping toolkit.js in the same folder.
3. Enter your own assumptions. The current calculator interface is in French; the glossary below explains each field.

## What the calculator does

- **Order contribution:** net revenue excluding tax minus product, packing, shipping, payment, other variable costs and acquisition cost. The number of orders required to cover fixed costs is available only when contribution is positive.
- **Acquisition:** CAC = ad spend / attributed new customers; ROAS = attributed sales excluding tax / ad spend. Neither ratio measures profit or proves causality.
- **Inventory:** reorder point = average daily demand × (lead time + safety days), rounded up. Stock position = physical units + confirmed incoming units. Suggested quantity targets the reorder point plus additional coverage. Check physical stock, expected arrival dates and supplier minimum orders before purchasing.

## French interface glossary

| French field | English meaning |
| --- | --- |
| Recette nette HT | Net revenue excluding tax |
| Coût produit | Product cost |
| Emballage | Packaging |
| Expédition à votre charge | Shipping cost you pay |
| Frais de paiement | Payment fees |
| Autres coûts variables | Other variable costs, including returns |
| CAC imputé à la commande | Acquisition cost allocated to the order |
| Charges fixes sur la période | Fixed costs for the period |
| Dépenses publicitaires | Advertising spend |
| Nouveaux clients attribués | Attributed new customers |
| Ventes attribuées HT | Attributed sales excluding tax |
| Stock disponible | Physical stock on hand |
| Unités entrantes confirmées | Confirmed incoming units |
| Ventes moyennes / jour | Average daily demand |
| Délai fournisseur (jours) | Supplier lead time in days |
| Stock de sécurité (jours) | Safety coverage in days |
| Couverture supplémentaire (jours) | Additional coverage in days |
| Calculer | Calculate |
| Non calculable | Not computable |

## Batch inventory analysis

Use the existing semicolon-delimited CSV format in [inventory.csv](inventory.csv). Preserve the French header exactly; each SKU must be unique, values must be non-negative, and physical and incoming stock must be whole units. Decimal dots and commas are accepted; quoted or multiline fields are not supported. Never paste customer or proprietary data.

## Validation and contribution

Run the existing automated tests with Node.js: `node toolkit.test.js`. Review the [contribution guide](CONTRIBUTING.md) and open issues. Feedback and reproducible improvements are welcome. Use fictional data only. The estimates are not accounting, financial advice or guaranteed forecasts.

MIT license for the repository's code and documentation only.
