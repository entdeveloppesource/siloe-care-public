# Préparer les données de stock

1. Dans votre outil de gestion, relevez uniquement les quantités disponibles par SKU et par emplacement pertinent. Utilisez des données agrégées, pas des commandes individuelles.
2. Ajoutez les arrivages réellement confirmés, la demande moyenne quotidienne sur une période représentative, le délai fournisseur estimé et les jours de sécurité.
3. Reportez ces colonnes dans le modèle `inventory.csv`. Le format n'est pas celui d'un export Shopify natif ; la conversion est manuelle.
4. Collez le CSV dans la page locale. Vérifiez les alertes physiques même si des arrivages sont annoncés. Contrôlez les quantités déjà allouées, les dates d'arrivée et les ruptures.
5. Avant toute commande fournisseur, vérifiez trésorerie, quantités minimales, conditions et saisonnalité. Ne déclenchez aucune commande automatiquement.

## Contrôle hebdomadaire

- Comparer vente réelle et hypothèse de demande.
- Corriger les délais et les arrivages annulés.
- Trier les références en risque de rupture.
- Valider les propositions de réapprovisionnement avec le responsable de stock.
- Documenter les anomalies sans conserver de données clients dans Git.

## Liste de contrôle d'une boutique

- Vérifier navigation mobile et recherche des produits.
- Tester le panier et le parcours de paiement sur un environnement autorisé.
- Contrôler disponibilité, délais et frais d'expédition affichés.
- Vérifier la lisibilité et la cohérence des informations produits.
- Valider les modifications sur un thème non publié avant tout déploiement.
