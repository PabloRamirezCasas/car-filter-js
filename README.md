# 🚗 Buscador de Autos - JS Vanilla (Filtros Avanzados)

## 📽️ Demostración del Funcionamiento

| 🔍 Filtrado Multi-campo | ⚠️ Sin Resultados |
| :---: | :---: |
| ![Filtrado dinámico](./img/filtrado.gif) | ![Alerta error](./img/error.gif) |

> **Nota:** El proyecto implementa una **arquitectura de filtrado encadenado** que permite cruzar hasta 7 criterios de búsqueda simultáneos sin recargar la página.

**[🔗 Ver Demo en Vivo](https://pabloramirezcasas.github.io/car-filter-js/)**

![Estado del Proyecto](https://img.shields.io/badge/Estado-Completado-green)

Este proyecto desarrolla un motor de búsqueda dinámico para un catálogo de vehículos, aplicando técnicas avanzadas de manipulación de arreglos y gestión del DOM con JavaScript moderno.

## 🚀 Funcionalidades
- **Filtrado en Tiempo Real:** Los resultados se actualizan instantáneamente al interactuar con cualquier selector del formulario.
- **Selectores Dinámicos:** Generación automática del rango de años en el HTML utilizando el objeto `Date` de JavaScript.
- **Validación de Resultados:** Sistema de control que detecta cuando no hay coincidencias y ofrece feedback visual al usuario.
- **Persistencia de Búsqueda:** Uso de un objeto global para mantener la integridad de los filtros seleccionados por el usuario.

## 🛠️ Conceptos Técnicos Aplicados
- **Higher Order Functions:** Uso extensivo de `.filter()` encadenados para segmentar la base de datos de forma limpia y eficiente.
- **Destructuring de Objetos:** Extracción limpia de propiedades para la renderización de las tarjetas de vehículos.
- **Arquitectura Funcional:** Separación de responsabilidades entre funciones de filtrado, limpieza de UI y renderización.
- **DOM Scripting:** Creación dinámica de elementos `option` y párrafos para mostrar la información sin usar `innerHTML`.

## 💡 Aprendizajes Clave
El mayor reto fue la **Lógica de Filtrado Múltiple**. En lugar de usar condicionales anidados complejos, implementé una estructura de funciones de alto orden donde cada filtro es independiente. Este enfoque de **Programación Funcional** es una base sólida para entender cómo funcionan los selectores en el ecosistema de **Redux** o el filtrado de datos en el backend con **Node/Express**.

## 🔧 Instalación y Uso

1. Clona el repositorio:
```bash
git clone https://github.com/PabloRamirezCasas/car-filter-js.git