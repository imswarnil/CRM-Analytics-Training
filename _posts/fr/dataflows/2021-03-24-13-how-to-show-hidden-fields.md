---
title: Afficher des champs cachés avec un schéma de dataflow
description: Roles et RolePath d'un nœud flatten sont cachés par défaut. Ajoutez une section schema au JSON pour les montrer, et sauvegardez le fichier avant.
lang: fr
section: dataflows
number: 13
slug: how-to-show-hidden-fields
nav: Schéma et sauvegarde JSON
icon: braces
permalink: "/fr/dataflows/how-to-show-hidden-fields/"
video: RMf50gmKnng
start: 1214.9
end: 1348.8
moments:
- at: 1214
  label: Flatten dans l'application Sales
- at: 1238
  label: Pourquoi Roles et RolePath sont cachés
- at: 1276
  label: Ce que fait une section schema
- at: 1303
  label: Prévisualiser le JSON
- at: 1325
  label: Télécharger d'abord une sauvegarde
questions:
- q: Vous avez aplati la hiérarchie mais ne trouvez pas le champ Roles dans une lentille. Pourquoi ?
  a: Flatten crée ses deux champs comme champs système, que l'interface cache. Mettez isSystemField à false pour eux dans une section schema et relancez le dataflow.
- q: Que faire avant de modifier un dataflow en production ?
  a: Téléchargez son fichier JSON. Si le changement casse quelque chose, rechargez ce fichier pour revenir à la version qui marchait.
snippets:
- title: Rendre visibles les champs de flatten
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "schema": {
          "objects": [
            {
              "label": "UserRoles",
              "fields": [
                { "name": "Roles", "label": "Roles", "isSystemField": false },
                { "name": "RolePath", "label": "Role Path", "isSystemField": false }
              ]
            }
          ]
        },
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath"
        }
      }
    }
---
L'application du modèle Sales a un nœud flatten qui marche : ouvrez son dataflow et cherchez « Flatten ».

Après une exécution, vous pouvez croire à un échec, car Roles et RolePath n'apparaissent pas dans une lentille. Ils sont là. Flatten les marque comme champs système, et l'interface les cache. Les règles de sécurité peuvent quand même les utiliser.

Pour les montrer, ajoutez au nœud une section `schema`. Un schéma change la description d'un champ, comme son libellé ou sa visibilité. Il ne change pas les données. C'est la même idée que le fichier de métadonnées importable avec un CSV.

Vous trouverez cette partie dans le JSON, pas dans la fenêtre normale du nœud. Les boutons du haut permettent de prévisualiser, télécharger et importer le JSON.

Téléchargez-le avant chaque changement, même petit. Cela prend quelques secondes, et c'est le retour le plus rapide quand un dataflow de production cesse de marcher.
