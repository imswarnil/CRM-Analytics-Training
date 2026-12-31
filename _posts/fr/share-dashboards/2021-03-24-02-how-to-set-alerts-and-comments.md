---
title: Alertes et commentaires sur les widgets
description: Créez une notification qui vous écrit quand un chiffre dépasse une limite, et annotez un widget pour en discuter avec vos collègues dans Chatter.
lang: fr
section: share-dashboards
number: 2
slug: how-to-set-alerts-and-comments
nav: Alertes et commentaires
icon: bell
permalink: "/fr/share-dashboards/how-to-set-alerts-and-comments/"
video: O3VOuWrCsIY
start: 114.7
end: 329.0
moments:
- at: 114
  label: Un tableau de bord, beaucoup de lecteurs
- at: 133
  label: Créer une notification sur un widget
- at: 187
  label: La limite et le filtre conservé
- at: 246
  label: Alertes pour managers et sur mobile
- at: 263
  label: Annoter un widget dans Chatter
questions:
- q: Combien de notifications un utilisateur CRM Analytics peut-il avoir ?
  a: 'Dix à la fois. Chacune lance une requête selon son calendrier : demandez de ne garder que celles sur lesquelles on agit.'
- q: Deux utilisateurs posent une alerte sur le même chiffre mais obtiennent des résultats différents. Pourquoi ?
  a: Une notification garde les filtres actifs à sa création. L'un surveille toute l'entreprise, l'autre un seul État, et la sécurité des lignes peut aussi différer.
- q: Peut-on créer une notification sur n'importe quel widget ?
  a: Sur la plupart, mais pas sur les chronologies ni les tableaux de valeurs. Utilisez plutôt un nombre ou un graphique qui montre la mesure.
links:
- title: 'Trailhead : personnaliser vos analyses'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_exploration_dashboard_navigation/wave_personalize_your_analytics
---
Une notification surveille un chiffre pour vous : personne n'a à ouvrir le tableau de bord chaque jour.

1. En mode affichage, ouvrez le menu d'un nombre ou d'un graphique et choisissez **Set Notification**.
2. Saisissez la condition, par exemple somme du montant supérieure à 76 millions.
3. Choisissez la fréquence de vérification, et si vous voulez un e-mail seulement la première fois.
4. Enregistrez. Pour un test, mettez une limite très basse pour que l'e-mail arrive.

L'alerte retient les filtres actifs. Filtrez d'abord sur Oregon et vous surveillez Oregon, pas toute l'entreprise. C'est pourquoi chacun crée la sienne. Chaque personne peut en avoir dix.

En 2021, il fallait se connecter comme manager pour créer une alerte à sa place. Aujourd'hui, vous pouvez ajouter des destinataires ayant accès au tableau de bord.

**Annotate**, dans le même menu, sert à discuter. Écrivez un commentaire, mentionnez une personne ou un groupe et joignez une capture d'écran. Cela apparaît aussi dans Chatter. Cela sert aussi aux retours pendant la construction d'un tableau de bord.
