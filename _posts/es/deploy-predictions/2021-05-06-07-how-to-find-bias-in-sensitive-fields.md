---
title: Marca campos sensibles para hallar sesgos en tu modelo
nav: Revisa sesgos
description: Un código postal puede sustituir algo que no debes usar, como la etnia. Marca un campo como sensible y mira qué otros campos actúan como su sustituto.
lang: es
section: deploy-predictions
number: 7
slug: how-to-find-bias-in-sensitive-fields
icon: shield-alert
permalink: "/es/deploy-predictions/how-to-find-bias-in-sensitive-fields/"
video: yS1hQtdjGr4
start: 1443.8
end: 1544.6
moments:
- at: 1443
  label: El sesgo requiere una decisión
- at: 1454
  label: Marca el campo como sensible
- at: 1467
  label: El escudo junto a un insight
- at: 1480
  label: Campos que actúan como sustituto
- at: 1504
  label: Limpia las versiones viejas
questions:
- q: "¿Qué es una variable proxy?"
  a: Un campo que parece inofensivo, pero lleva casi la misma información que uno sensible. Un código postal, por ejemplo, puede revelar mucho sobre los ingresos o la etnia.
- q: La herramienta marca un campo como proxy de uno sensible. ¿Debes quitarlo?
  a: No automáticamente. Revisa qué tan fuerte es la relación, si el campo es necesario y qué dice tu equipo legal o de ética. En decisiones sobre personas, como préstamos, quítalo si dudas.
---
Algunos campos no deben decidir lo que le pasa a una persona: edad, género, etnia. Dejarlos fuera es el primer paso, pero no siempre basta.

Piensa en un banco que aprueba préstamos. El modelo no tiene un campo de etnia, pero tiene el código postal. En algunas ciudades el código postal dice casi lo mismo. El modelo podría tratar injustamente a la gente sin que nadie lo note. Un campo así se llama proxy.

Einstein Discovery puede ayudarte a buscarlo:

1. Abre los ajustes y haz clic en el campo sensible.
2. Activa la revisión de sesgo.
3. Ejecuta el modelo otra vez.

Ahora un escudo marca los insights que usan el campo. La herramienta también avisa de otros campos que se comportan como él.

La herramienta solo muestra el riesgo. Las personas tienen que decidir si el campo se queda, y conviene anotar la razón.

Después de esta revisión, borra las versiones que no necesitas. Entonces implementas la correcta.
