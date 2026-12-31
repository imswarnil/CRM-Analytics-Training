---
title: Guarda, ejecuta y programa una receta
nav: Ejecuta y programa
description: Una receta no crea nada hasta que tiene un nodo de salida y se ejecuta. Agrega la salida, usa Save and Run, síguela en Monitor y define un horario.
lang: es
section: recipes
number: 9
slug: how-to-save-run-and-schedule
icon: calendar-check
permalink: "/es/recipes/how-to-save-run-and-schedule/"
video: RwAjt3m4uBU
start: 1591.9
end: 1690.3
moments:
- at: 1591
  label: Agrega el nodo de salida
- at: 1625
  label: Save and Run
- at: 1637
  label: Sigue el trabajo en Monitor
- at: 1664
  label: Prográmala desde el menú de la receta
questions:
- q: "¿Cuál es la diferencia entre Save y Save and Run?"
  a: Save guarda solo los pasos. Save and Run además inicia el trabajo, y ese trabajo crea o reemplaza el dataset.
- q: Ayer se cambió una receta, pero el dashboard se ve igual. ¿Qué revisas?
  a: Comprueba en Monitor si la receta corrió después del cambio y si terminó bien. Una receta guardada que no corrió deja el dataset viejo.
links:
- title: 'Trailhead: prepara tus datos'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Todos los pasos hasta ahora son solo un plan. La vista previa muestra una muestra, y aún no existe ningún dataset.

1. Haz clic en el signo más después del último nodo y elige **Output**.
2. Deja el tipo en **Dataset** y ponle un nombre claro. Haz clic en Apply.
3. Haz clic en **Save and Run** y nombra la receta. **Save** solo conserva tu trabajo, pero no inicia nada.
4. En Data Manager, abre **Monitor** para ver si el trabajo está corriendo, terminó o falló.
5. Ve a la lista de recetas, abre el menú junto a la tuya y define un horario.

Piensa qué debe correr antes. Si la receta lee objetos sincronizados, iníciala después de que termine la sincronización. Si lee un dataset, iníciala después del trabajo que crea ese dataset.

Activa también las notificaciones, para enterarte de un fallo antes que tus usuarios. El dataset conserva los datos de la última ejecución correcta, y un número viejo se ve igual que uno nuevo.
