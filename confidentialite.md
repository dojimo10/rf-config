# Risk Fixer – Politique de confidentialité

*Dernière mise à jour : 15 décembre 2026*

Risk Fixer est une extension de navigateur non officielle, sans lien avec Vest Markets, Tradeify ni Horizon. Elle fonctionne uniquement sur `next.vestmarkets.com`, `app.tradeifyperps.co` et `horizon.trade`. Elle calcule la taille de position et le levier à partir d'un risque en dollars, affiche des lignes SL/TP sur le graphique et dessine l'indicateur IB V3.1.

## Données stockées sur ton ordinateur

Tes réglages (risque, gain visé, indicateurs activés) et ta clé d'accès personnelle sont enregistrés dans le stockage local de ton navigateur, sur le site concerné (Vest, Tradeify Perps ou Horizon). Ils ne quittent pas ton ordinateur, sauf la clé, comme expliqué ci-dessous.

## Données envoyées

Pour afficher l'indicateur IB V3.1, l'extension envoie au serveur de l'indicateur :

- le marché affiché (par exemple SPX-USD-PERP) et l'unité de temps du graphique ;
- ta clé d'accès personnelle, donnée par le propriétaire de l'indicateur, pour vérifier que tu es autorisé ;
- un identifiant de session aléatoire, pour qu'une clé ne serve que sur un appareil à la fois.

Le serveur de l'indicateur est hébergé chez Render (`onrender.com`) ou sur l'ordinateur du propriétaire, joint par un tunnel Cloudflare (`trycloudflare.com`). L'adresse du serveur à utiliser est lue dans ce dépôt public (`ib.json`), via GitHub.

Le serveur renvoie seulement les dessins à afficher. Pour repérer les abus (clé partagée, utilisation par un programme), il garde en mémoire, pour chaque clé : le nombre de demandes, l'heure de la dernière, les marchés consultés et le nombre d'adresses IP différentes sur la dernière heure. Ces informations ne sont pas conservées au-delà du redémarrage du serveur et ne sont partagées avec personne. Les intermédiaires techniques (Render, Cloudflare, GitHub) peuvent conserver des journaux techniques, comme l'adresse IP et l'heure de la demande.

L'extension lit aussi les prix publics de Vest Markets, de Tradeify Perps et de Horizon, directement depuis leurs serveurs, pour faire ses calculs.

## Ce que l'extension ne fait pas

- Elle ne collecte pas ton nom, ton e-mail, ton solde, tes positions ni ton historique de navigation.
- Elle n'a pas accès à tes identifiants Vest, Tradeify ou Horizon et ne passe jamais d'ordre : c'est toi qui cliques sur Buy ou Sell.
- Elle ne contient ni publicité ni outil de suivi, et aucune donnée n'est vendue ou partagée.

## Supprimer tes données

Désinstalle l'extension, ou efface les données des sites `next.vestmarkets.com` et `app.tradeifyperps.co` dans les réglages de ton navigateur. Pour faire supprimer ta clé, contacte le propriétaire de l'extension via sa page sur le Chrome Web Store.
