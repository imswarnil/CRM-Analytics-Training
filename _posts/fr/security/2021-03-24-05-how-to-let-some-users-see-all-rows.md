---
title: Laisser certains utilisateurs voir toutes les lignes d'un jeu
nav: Ceux qui voient tout
description: 'Donnez un accès complet à dix personnes sans changer de rôles : un champ sur l''utilisateur, un champ constant dans le jeu et une ligne de plus au prédicat.'
lang: fr
section: security
number: 5
slug: how-to-let-some-users-see-all-rows
icon: scan-eye
permalink: "/fr/security/how-to-let-some-users-see-all-rows/"
video: bMAmFPI1qLY
start: 477.1
end: 603.8
moments:
- at: 477
  label: Qui a besoin de tout voir
- at: 501
  label: Ajouter un champ à l'objet User
- at: 537
  label: Le remplir pour dix personnes
- at: 549
  label: La même valeur sur chaque ligne
questions:
- q: Un analyste bas dans la hiérarchie doit voir toutes les lignes. Comment faire sans nouveau rôle ?
  a: Un champ sur User qui marque ces personnes, un champ constant de même valeur sur chaque ligne, et un « ou » dans le prédicat qui compare les deux.
- q: Un prédicat utilise un champ personnalisé de User et les requêtes échouent. Que vérifier ?
  a: Que l'Analytics Cloud Security User a un accès en lecture à ce champ, car CRM Analytics le lit avec cet utilisateur.
snippets:
- title: Propriétaire, hiérarchie ou accès complet
  lang: text
  code: '''OwnerId'' == "$User.Id" || ''Owner.Role.Roles'' == "$User.UserRoleId" || ''SeeAll'' == "$User.See_All_Data__c"

    '
---
Dans la plupart des entreprises, quelques personnes doivent tout voir sans être au sommet : un analyste des opérations, un partenaire financier, un admin. Ne les déplacez pas dans la hiérarchie pour cela. Utilisez un indicateur.

1. Ajoutez un champ à l'objet **User**, par exemple `See_All_Data__c`.
2. Mettez-le à `Yes` pour les dix personnes et laissez-le vide pour les autres.
3. Dans la recette ou le dataflow, ajoutez un champ `SeeAll` de valeur `Yes` sur **chaque** ligne.
4. Ajoutez une troisième condition au prédicat : le `SeeAll` de la ligne égale le `See_All_Data__c` de l'utilisateur.

Chaque ligne dit Yes. Pour les dix personnes la condition est vraie sur chaque ligne : elles voient tout. Pour les autres elle est fausse, et les conditions de propriétaire et de rôle décident comme avant.

Donnez au Security User un accès en lecture au nouveau champ, sinon le prédicat ne peut pas le lire.

Après avoir changé l'indicateur, la personne doit se déconnecter puis se reconnecter. La valeur est lue une fois par session.
