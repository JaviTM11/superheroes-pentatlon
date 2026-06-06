// ============================================
// app.routes.ts - Rutas de la aplicación
// ============================================
// Aquí definimos qué componente se carga en cada URL.
// Usamos lazy loading para cargar los componentes solo
// cuando el usuario navega a esa ruta, mejorando el
// rendimiento inicial de la aplicación.

import { Routes } from '@angular/router';

export const routes: Routes = [

    // Ruta raíz - redirige automáticamente a /heroes
    {
        path: '',
        redirectTo: 'heroes',
        pathMatch: 'full' // Solo redirige si la URL es exactamente '/'
    },

    // Ruta /heroes - Lista y gestión de superhéroes
    // loadComponent carga el componente de forma lazy (perezosa)
    // Solo se descarga el código cuando el usuario visita esta ruta
    {
        path: 'heroes',
        loadComponent: () =>
            import('./features/heroes/heroes-list/heroes-list.component')
                .then(m => m.HeroesListComponent)
    },

    // Ruta /heroes/new - Formulario para crear un nuevo héroe
    {
        path: 'heroes/new',
        loadComponent: () =>
            import('./features/heroes/hero-form/hero-form.component')
                .then(m => m.HeroFormComponent)
    },

    // Ruta /heroes/:id/edit - Formulario para editar un héroe existente
    // :id es un parámetro dinámico que representa el id del héroe
    {
        path: 'heroes/:id/edit',
        loadComponent: () =>
            import('./features/heroes/hero-form/hero-form.component')
                .then(m => m.HeroFormComponent)
    },

    // Ruta /simulator - Simulador del Pentatlón
    {
        path: 'simulator',
        loadComponent: () =>
            import('./features/simulator/simulator.component')
                .then(m => m.SimulatorComponent)
    },

    // Ruta comodín - Si la URL no coincide con ninguna ruta, redirige a /heroes
    {
        path: '**',
        redirectTo: 'heroes'
    }

];