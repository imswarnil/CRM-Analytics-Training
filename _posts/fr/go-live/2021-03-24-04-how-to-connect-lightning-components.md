---
title: Connecter un tableau de bord à des composants Lightning
nav: Événements Lightning
description: Avec l'Analytics SDK, un clic sur un tableau de bord peut mettre à jour un composant Lightning, et un composant peut filtrer le tableau de bord de la page.
lang: fr
section: go-live
number: 4
slug: how-to-connect-lightning-components
icon: plug-zap
permalink: "/fr/go-live/how-to-connect-lightning-components/"
video: "-_XMAbPTbW4"
start: 260.6
end: 338.2
moments:
- at: 260
  label: À quoi sert le SDK
- at: 274
  label: Les compétences nécessaires
- at: 286
  label: Un clic que les autres entendent
- at: 315
  label: Où en lire plus
questions:
- q: Comment un composant Lightning peut-il filtrer un tableau de bord intégré ?
  a: Il déclenche l'événement wave:update avec le filtre en chaîne JSON, le nom développeur du tableau de bord et le type "dashboard".
- q: Quand le SDK est-il de trop pour un tableau de bord intégré ?
  a: Quand il suffit de filtrer sur l'enregistrement de la page. Le composant tableau de bord de Lightning App Builder a un réglage de filtre pour cela, sans code.
snippets:
- title: Filtrer un tableau de bord intégré depuis un composant Aura
  lang: js
  code: |
    ({
      showWonDeals: function (component) {
        var filter = {
          datasets: {
            opportunities: [
              { fields: ["StageName"], selection: ["Closed Won"] }
            ]
          }
        };
        var evt = $A.get("e.wave:update");
        evt.setParams({
          value: JSON.stringify(filter),
          devName: component.get("v.dashboardName"),
          type: "dashboard"
        });
        evt.fire();
      }
    })
links:
- title: 'Salesforce Developers : exemple d''événement update'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example1.html
- title: 'Salesforce Developers : exemple d''événement selectionChanged'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example2.html
---
Vous pouvez placer un tableau de bord sur une page Lightning sans code. L'Analytics SDK sert à l'étape suivante : quand le tableau de bord et les autres composants de la page doivent réagir entre eux.

Il fonctionne avec des événements, dans les deux sens :

- **Depuis le tableau de bord.** Un utilisateur sélectionne une barre. Le tableau de bord envoie `wave:selectionChanged` avec les lignes sélectionnées, et votre composant peut afficher l'enregistrement correspondant.
- **Vers le tableau de bord.** Un utilisateur choisit une valeur dans votre composant. Celui-ci envoie `wave:update`, et le tableau de bord se filtre.

Il faut un peu de développement Salesforce : composants, événements et JavaScript. C'est une bonne compétence à côté de la création de tableaux de bord, car peu de gens connaissent les deux côtés.

Quand un filtre ne fait rien, vérifiez d'abord les noms. L'événement exige les noms développeur du tableau de bord et du jeu de données, pas les libellés affichés. Un mauvais nom ne produit en général aucune erreur visible.

Essayez le réglage de filtre du composant standard avant d'écrire du code. Il suffit pour beaucoup de pages d'enregistrement.
