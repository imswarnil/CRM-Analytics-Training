---
title: Marquer les champs sensibles pour repérer un biais
nav: Chercher un biais
description: Un code postal peut remplacer une donnée interdite, comme l'origine ethnique. Marquez un champ sensible et voyez quels champs lui servent de relais.
lang: fr
section: deploy-predictions
number: 7
slug: how-to-find-bias-in-sensitive-fields
icon: shield-alert
permalink: "/fr/deploy-predictions/how-to-find-bias-in-sensitive-fields/"
video: yS1hQtdjGr4
start: 1443.8
end: 1544.6
moments:
- at: 1443
  label: Le biais demande une décision
- at: 1454
  label: Marquer le champ comme sensible
- at: 1467
  label: Le bouclier à côté d'un insight
- at: 1480
  label: Les champs qui servent de substitut
- at: 1504
  label: Nettoyer les anciennes versions
questions:
- q: Qu'est-ce qu'une variable proxy ?
  a: Un champ d'apparence anodine qui porte presque la même information qu'un champ sensible. Un code postal peut en dire long sur le revenu ou l'origine.
- q: L'outil marque un champ comme proxy d'un champ sensible. Faut-il le retirer ?
  a: Pas automatiquement. Vérifiez la force du lien, l'utilité du champ et l'avis juridique ou éthique. Pour des décisions sur des personnes, comme un prêt, retirez-le en cas de doute.
---
Certains champs ne doivent pas décider du sort d'une personne : âge, genre, origine. Les écarter est la première étape, mais ne suffit pas toujours.

Pensez à une banque qui accorde des prêts. Le modèle n'a pas de champ d'origine ethnique, mais il a le code postal. Dans certaines villes, le code postal dit presque la même chose. Le modèle pourrait traiter des gens injustement sans que personne le voie. Un tel champ s'appelle un proxy.

Einstein Discovery peut vous aider à le chercher :

1. Ouvrez les réglages et cliquez sur le champ sensible.
2. Activez la vérification de biais.
3. Relancez le modèle.

Un bouclier marque maintenant les insights qui utilisent ce champ. L'outil signale aussi les champs qui se comportent comme lui.

L'outil ne fait que montrer le risque. Des personnes doivent décider si le champ reste, et il est bon d'écrire la raison.

Après ce contrôle, supprimez les versions inutiles. Puis déployez la bonne.
