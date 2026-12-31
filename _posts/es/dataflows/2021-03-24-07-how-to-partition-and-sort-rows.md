---
title: Particiona y ordena filas en computeRelative
description: computeRelative da respuestas erróneas si las filas no están agrupadas y ordenadas. Carga un CSV con edgemart, particiona por oportunidad y ordena por fecha.
lang: es
section: dataflows
number: 7
slug: how-to-partition-and-sort-rows
nav: Partición y orden
icon: list-ordered
permalink: "/es/dataflows/how-to-partition-and-sort-rows/"
video: fiVVRLc58Yw
start: 1309.2
end: 1514.8
moments:
- at: 1309
  label: Por qué importa el orden de las filas
- at: 1332
  label: Crea un dataflow aparte
- at: 1343
  label: Carga el dataset CSV con edgemart
- at: 1402
  label: Elige la partición y el orden
- at: 1443
  label: Mira el resultado en una hoja de cálculo
questions:
- q: "¿Qué hacen partition by y order by en computeRelative?"
  a: Partition by junta las filas de un mismo elemento, como una oportunidad. Order by ordena las filas dentro de ese grupo, así que anterior y siguiente tienen un significado claro.
- q: "¿Qué devuelve previous() en la primera fila de una partición?"
  a: No hay fila anterior, así que obtienes null o el valor predeterminado que definiste. Nunca toma una fila de otra partición.
snippets:
- title: Agrupa por oportunidad, la fila más antigua primero
  lang: json
  code: |
    {
      "Add_Previous_Values": {
        "action": "computeRelative",
        "parameters": {
          "source": "Load_Snapshots",
          "partitionBy": ["OpportunityId"],
          "orderBy": [
            { "name": "SnapshotDate", "direction": "asc" }
          ],
          "computedFields": [
            {
              "name": "PrevStage",
              "label": "Previous Stage",
              "expression": {
                "sourceField": "Stage",
                "offset": "previous()",
                "default": "N/A"
              }
            }
          ]
        }
      }
    }
---
"Anterior" no significa nada hasta que las filas estén en orden. El archivo cargado está ordenado por mes, así que la fila de arriba de una oportunidad pertenece a otra. Corrige eso antes de agregar cualquier campo.

1. Crea un dataflow nuevo para este ejercicio.
2. Agrega un nodo edgemart y elige el dataset CSV. No se creó en este dataflow, así que hay que cargarlo.
3. Agrega un nodo computeRelative con ese nodo como origen.
4. Pon **Partition by** en la oportunidad.
5. Pon **Order by** en la fecha del snapshot, ascendente.

Piensa en ello como ordenar una hoja de cálculo. Todas las filas de la primera oportunidad quedan juntas, la más antigua arriba, y luego todas las de la segunda.

La primera fila de cada grupo no tiene nada antes. Dale al campo un valor predeterminado como "N/A", para que no quede vacío.

Nuestro archivo usa el nombre de la oportunidad. Con datos reales, usa el ID del registro, porque dos ventas pueden tener el mismo nombre y se mezclarían en un grupo.
