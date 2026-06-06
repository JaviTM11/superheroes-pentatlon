# 🦸 Superhero Pentathlon

Aplicación web desarrollada con **Angular 19** y **TailwindCSS** que permite gestionar superhéroes y simular el Pentatlón de Superhéroes.

## 🚀 Tecnologías utilizadas

- **Angular 19** - Framework frontend
- **TypeScript** - Lenguaje de programación
- **TailwindCSS v4** - Framework de estilos
- **Angular Reactive Forms** - Gestión de formularios
- **Angular HttpClient** - Peticiones HTTP a la API

## 📋 Funcionalidades

### Gestión de Superhéroes (CRUD)
- ✅ Listar todos los superhéroes
- ✅ Crear un nuevo superhéroe con nombre, imagen y atributos
- ✅ Editar un superhéroe existente
- ✅ Eliminar un superhéroe

### Simulador de Pentatlón
- ✅ Seleccionar 3 superhéroes distintos
- ✅ Calcular los resultados de las 5 pruebas
- ✅ Mostrar clasificación final con medallas (🥇🥈🥉)
- ✅ Tabla detallada de puntos por prueba

## ⚙️ Instalación y ejecución

### Requisitos previos
- [Node.js](https://nodejs.org/) v18 o superior
- [Angular CLI](https://angular.dev/tools/cli) v19

### Pasos

1. **Clona o descomprime el proyecto**

2. **Instala las dependencias**

```bash
npm install
```

3. **Inicia el servidor de desarrollo**

```bash
ng serve
```

4. **Abre el navegador en**

```
http://localhost:4200
```

## 📁 Estructura del proyecto

```
src/
  app/
    core/
      models/
        hero.model.ts        → Interfaces TypeScript del héroe
      services/
        api-key.service.ts   → Gestión de la API Key
        hero.service.ts      → Llamadas a la API de héroes
    features/
      heroes/
        heroes-list/         → Listado de héroes
        hero-form/           → Formulario crear/editar
      simulator/             → Simulador del Pentatlón
    shared/
      components/
        navbar.component.ts  → Barra de navegación
```

## 🔑 API

La aplicación usa la API de [Applivery](https://codetest-api.applivery.io/reference).

- La **API Key** se genera automáticamente al iniciar la app y se guarda en `localStorage`
- Las **imágenes** se almacenan en `localStorage` ya que la API no las persiste

## 🏆 Pruebas del Pentatlón

| Prueba | Fórmula |
|--------|---------|
| 🏙️ Trepar Rascacielos | (Fuerza × 4) - (Peso × 2) |
| 😂 Contar Chiste | (Carisma²) - (suma carisma oponentes) |
| 🎯 Tiro al Villano | (Agilidad + Fuerza) + (si va último: +5) |
| 💨 200km Lisos | (Agilidad × 4) + (Resistencia × 2) + (si ganó prueba anterior: +10, sino -1) |
| 🐱 Rescate de Gatitos | (Agilidad × 2) + (si ganó ≥2 pruebas: +5) |

**Puntuación por prueba:** 🥇 1º → 5pts · 🥈 2º → 3pts · 🥉 3º → 1pt