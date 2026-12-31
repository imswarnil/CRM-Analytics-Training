---
title: Formato de moneda y nombres de API en una lente
nav: Moneda y nombres API
description: Dale a una medida un símbolo de moneda con un formato propio, aplícalo a todo el dataset y mira por qué SAQL sigue usando los nombres de API.
lang: es
section: explore-data
number: 5
slug: how-to-format-currency
icon: euro
permalink: "/es/explore-data/how-to-format-currency/"
video: G3NLtd5A1VM
start: 736.6
end: 889.7
moments:
- at: 736
  label: Abre el formato de número
- at: 755
  label: Escribe tu propio símbolo
- at: 804
  label: Guarda para todos
- at: 833
  label: Revisa el resultado
- at: 861
  label: SAQL conserva los nombres de API
questions:
- q: Renombraste un campo, pero tu consulta SAQL con el nombre nuevo falla. ¿Por qué?
  a: Cambió la etiqueta, no el nombre de API. SAQL usa el nombre de API, por ejemplo 'AccountId.Name', diga lo que diga la etiqueta.
- q: "¿Un formato en euros convierte los montos a euros?"
  a: No. Solo cambia cómo se muestra el número. Para convertir, calcula el valor en la receta o usa los campos de moneda convertida de Salesforce.
snippets:
- title: Usa nombres de API, no etiquetas
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'AccountId.Name';
    q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'sum_Amount';
---
Un monto sin símbolo de moneda deja a la gente adivinando. Arréglalo una vez para el dataset:

1. Abre **Fields** en la lente y selecciona la medida, aquí Amount.
2. Elige un formato de número. Hay varios estilos de moneda listos.
3. Si falta el tuyo, empieza un formato personalizado y pega el símbolo que necesitas, como €.
4. Guarda y confirma que el cambio se aplique en todas partes.

Recarga la página y mira la suma del monto. Si no habías guardado la lente, abre el dataset otra vez; el formato sigue ahí porque pertenece al dataset.

Un formato es solo un ajuste de presentación. Pone un signo de euro delante del número, pero no convierte nada. Si los datos están en dólares, el gráfico ahora está mal.

Las etiquetas nuevas no cambian los nombres de los campos. En SAQL el nombre de la cuenta sigue siendo `AccountId.Name`, aunque todos los gráficos digan "Account Name". Cuando una consulta no encuentre un campo, comprueba que usaste el nombre de API.
