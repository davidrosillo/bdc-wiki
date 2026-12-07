---
id: changelog
sidebar_position: 99
slug: /changelog
title: Registro de cambios y estructura de la wiki
---

# Registro de cambios y estructura de la wiki

Esta página registra la versión del reglamento de prueba de juego documentada en esta wiki y explica cómo está organizada la documentación para futuras actualizaciones de reglas, escenarios, campañas y facciones.

---

## Historial de versiones

### Prueba de juego v1.20
- Actualizada la wiki a **Black Death City Prueba de juego v1.20**.
- **Capítulo 3 - Escenarios (`scenarios/`):** Añadidos el **Escenario VIII: Quemar a la bruja** y el **Escenario IX: Rumores de reliquias**, además de reglas de escenario actualizadas.
- **Capítulo 4 - Bandas (`warbands/`):** Añadida la facción **Nachtwraiths** (`warbands/nachtwraiths/`), incluyendo reglas de facción, equipo, Saber de los Inmortales y Pergaminos de guerrero, junto con ajustes de equilibrio en facciones y reglas.
- **Capítulo 6 - Referencia (`reference/`):** Añadida la **[Hoja de recordatorios](/docs/reference#black-death-city---hoja-de-recordatorios)** y la guía de referencia de **[Lista de banda](/docs/reference#lista-de-banda-y-tarjetas-de-guerrero-imprimibles) y Tarjetas de guerrero**.
- **Actualizaciones de reglas y equilibrio:** Actualizados los conceptos básicos, batallas, rasgos de arma, magia y reglas de campaña para reflejar las revisiones de la v1.20.

### Prueba de juego v1.11
- Conversión inicial completa del reglamento **Black Death City Prueba de juego v1.11** a la wiki web.
- **Introducción:** Ambientación, principios básicos, dados y mediciones, y nociones básicas de bandas y miniaturas.
- **Capítulo 1 - Conceptos básicos (`core-concepts/`):** Perfiles de guerrero, acciones, movimiento, escenografía, línea de visión y mecánicas básicas.
- **Capítulo 2 - Batallas (`battles/`):** Secuencia previa a la batalla, estructura de turno, combate cuerpo a cuerpo y a distancia, rasgos de arma, magia y plegarias, y moral.
- **Capítulo 3 - Escenarios (`scenarios/`):** Preparación de escenarios, objetivos, giros y todos los escenarios jugables.
- **Capítulo 4 - Bandas (`warbands/`):** Reglas de creación de bandas, listas de facción, Pergaminos de guerrero, listas de equipo y saberes de hechizos de facción.
- **Capítulo 5 - Campañas (`campaigns/`):** Progresión de campaña, [secuencia posterior a la batalla](/docs/campaigns/aftermath-sequence), exploración, heridas, Putrefacción Negra, curiosidades y reliquias.

---

## Cómo está organizada esta wiki

Los archivos fuente de la wiki residen en `docs/` y están agrupados por capítulo del reglamento para que las futuras revisiones de prueba de juego puedan actualizarse con limpieza:

| Directorio / Archivo | Contenido | Cómo actualizar |
| :--- | :--- | :--- |
| `introduction.md` | Resumen del juego, convenciones de dados e introducción general | Edita directamente para cambios en la introducción básica. |
| `core-concepts/` | Reglas básicas, atributos, acciones, escenografía y palabras clave | Cada tema principal tiene su propio archivo `.md` ordenado por `sidebar_position`. |
| `battles/` | Secuencia de batalla, combate, rasgos de arma, magia y moral | Actualiza los archivos individuales de fase de batalla o rasgo cuando se revisen las reglas. |
| `scenarios/` | Reglas de escenario y páginas individuales de cada escenario | Añade nuevos escenarios como archivos `.md` con el siguiente `sidebar_position`. |
| `warbands/` | Reglas de banda y una subcarpeta o conjunto de páginas por facción | Añade nuevas facciones creando una carpeta de facción nueva (con `_category_.json`), reglas de banda y Pergaminos de guerrero `.mdx` usando el componente `<FighterScroll>`. |
| `campaigns/` | Reglas de campaña, secuencia posterior a la batalla, exploración, curiosidades y reliquias | Actualiza las tablas de campaña (`curiosities.md`, `relics.md`, etc.) de forma independiente sin tocar las reglas básicas. |
| `changelog.md` | Historial de versiones y estructura de la documentación | Añade las nuevas entradas de versión de prueba de juego al principio de **Historial de versiones**. |

### Añadir nuevas facciones o actualizaciones de reglas

1. **Nueva facción:** Crea una subcarpeta dentro de `docs/warbands/` con un archivo `_category_.json`, una página de resumen/equipo de facción y archivos `.mdx` para los Pergaminos de guerrero importando `FighterScroll` desde `@site/src/components/FighterScroll`.
2. **Fe de erratas o nueva versión de prueba de juego:** Actualiza el archivo `.md` o `.mdx` afectado en su carpeta de capítulo correspondiente y registra los cambios bajo un nuevo encabezado de versión en esta página.
3. **Traducciones (`i18n`):** Mantén `docs/` en el texto original en inglés; las traducciones localizadas se gestionan por separado mediante `i18n/` de Docusaurus.
