---
title: Cifra datasets con Shield
nav: Cifrado con Shield
description: Los datasets pueden cifrarse en reposo si tu empresa tiene Salesforce Shield. Usan su propia clave, y las claves viejas siguen leyendo datasets antiguos.
lang: es
section: go-live
number: 3
slug: how-to-encrypt-datasets-with-shield
icon: lock
permalink: "/es/go-live/how-to-encrypt-datasets-with-shield/"
video: "-_XMAbPTbW4"
start: 209.7
end: 260.8
moments:
- at: 209
  label: Necesitas Shield
- at: 231
  label: Una clave aparte para datasets
- at: 245
  label: Qué pasa cuando cambia la clave
questions:
- q: "¿El cifrado de Shield controla qué filas ve un usuario?"
  a: No. Protege los datos guardados contra alguien que acceda a los archivos. Lo que ven los usuarios lo siguen decidiendo los permisos, el compartir de la app y el predicado de seguridad.
- q: "¿Qué pasa con los datasets antiguos cuando creas una clave de cifrado nueva?"
  a: La clave vieja se archiva, no se elimina, así que los datasets cifrados con ella se siguen pudiendo leer. Los datos nuevos se cifran con la clave nueva.
links:
- title: 'Trailhead: primeros pasos con Shield Platform Encryption'
  url: https://trailhead.salesforce.com/content/learn/modules/spe_admins/spe_admins_get_started
---
Algunas empresas, por ejemplo bancos y hospitales, deben cifrar los datos guardados con una clave que ellas controlen. CRM Analytics lo admite para datasets con **Shield Platform Encryption**, un producto de pago de Salesforce.

Con Shield creas en Setup una clave para Analytics. Es independiente de la clave de tus campos normales de Salesforce, así que activar una no activa la otra.

Puedes cambiar la clave después. Digamos que diez datasets se escribieron con la clave vieja. Esa clave se queda en el archivo, así que los diez se siguen pudiendo abrir. Los datos escritos después del cambio usan la nueva. Nunca destruyas una clave vieja mientras un dataset la necesite, porque sin la clave esos datos no se pueden leer.

No confundas cifrado con acceso. El cifrado protege los archivos en el almacenamiento. Un usuario que puede abrir un dataset ve valores normales y legibles. Para ocultar filas a los usuarios sigues necesitando el compartir o un predicado de seguridad.
