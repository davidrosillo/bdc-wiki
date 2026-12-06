---
id: changelog
sidebar_position: 99
slug: /changelog
title: Registro de cambios y estructura de la wiki
---

# Registro de cambios y estructura de la wiki

Esta página lleva el registro de la versión del reglamento de prueba documentada en esta wiki y explica cómo está organizada la documentación para futuras actualizaciones de reglas, escenarios, campañas y facciones.

---

## Historial de versiones

### Prueba de juego v1.11
- Conversión inicial completa del reglamento **Black Death City Prueba de juego v1.11** a la wiki web.
- **Introducción:** Ambientación, principios básicos, dados y mediciones, y fundamentos de bandas/miniaturas.
- **Capítulo 1 - Conceptos básicos (`core-concepts/`):** Perfiles de guerrero, acciones, movimiento, terreno, línea de visión y mecánicas básicas.
- **Capítulo 2 - Batallas (`battles/`):** Secuencia previa a la batalla, estructura de turnos, combate cuerpo a cuerpo y a distancia, rasgos de arma, magia y plegarias, y moral.
- **Capítulo 3 - Escenarios (`scenarios/`):** Preparación de escenarios, objetivos, giros y todos los escenarios jugables.
- **Capítulo 4 - Bandas (`warbands/`):** Reglas de creación de bandas, listas de facción, Pergaminos de guerrero, listas de equipo y saberes mágicos de facción.
- **Capítulo 5 - Campañas (`campaigns/`):** Progresión de campaña, secuencia posterior a la batalla, exploración, heridas, Peste Negra, curiosidades y reliquias.

---

## Cómo está organizada esta wiki

Los archivos fuente de la wiki se encuentran en `docs/` y están agrupados por capítulo del reglamento para que las futuras revisiones de la prueba de juego puedan actualizarse limpiamente:

| Directorio / Archivo | Contenido | Cómo actualizar |
| :--- | :--- | :--- |
| `introduction.md` | Visión general del juego, convenciones de dados e introducción general | Edita directamente para cambios en la introducción básica. |
| `core-concepts/` | Reglas básicas, atributos, acciones, terreno y palabras clave | Cada tema principal tiene su propio archivo `.md` ordenado por `sidebar_position`. |
| `battles/` | Secuencia de batalla, combate, rasgos de arma, magia y moral | Actualiza los archivos individuales de fase de batalla o rasgo según se revisen las reglas. |
| `scenarios/` | Reglas de escenarios y páginas individuales de cada escenario | Añade nuevos escenarios como archivos `.md` con el siguiente `sidebar_position`. |
| `warbands/` | Reglas de bandas y una subcarpeta o conjunto de páginas por facción | Añade nuevas facciones creando una nueva carpeta de facción (con `_category_.json`), reglas de banda y archivos `.mdx` para Pergaminos de guerrero usando el componente `<FighterScroll>`. |
| `campaigns/` | Reglas de campaña, secuencia posterior a la batalla, exploración, curiosidades y reliquias | Actualiza las tablas de campaña (`curiosities.md`, `relics.md`, etc.) de forma independiente sin tocar las reglas básicas. |
| `changelog.md` | Historial de versiones y estructura de la documentación | Añade las nuevas entradas de versión de prueba de juego en la parte superior de **Historial de versiones**. |

### Añadir nuevas facciones o actualizaciones de reglas

1. **Nueva facción:** Crea una subcarpeta dentro de `docs/warbands/` con un archivo `_category_.json`, una página de resumen/equipo de facción y archivos `.mdx` para los Pergaminos de guerrero importando `FighterScroll` desde `@site/src/components/FighterScroll`.
2. **Erratas de reglas / Nueva versión de prueba de juego:** Actualiza el archivo `.md` o `.mdx` afectado en su carpeta de capítulo correspondiente y registra los cambios bajo un nuevo encabezado de versión en esta página.
3. **Traducciones (`i18n`):** Mantén `docs/` en el texto original en inglés; las traducciones localizadas se gestionan por separado mediante `i18n/` de Docusaurus.
