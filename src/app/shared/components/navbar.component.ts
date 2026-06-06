// ============================================
// navbar.component.ts - Barra de navegación
// ============================================
// Componente reutilizable que aparece en todas las páginas.
// Permite navegar entre la lista de héroes y el simulador.

import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-navbar',
    standalone: true,
    // RouterLink permite usar [routerLink] en el HTML para navegar entre rutas
    // RouterLinkActive añade una clase CSS cuando la ruta está activa
    imports: [RouterLink, RouterLinkActive],
    template: `
    <!-- Barra de navegación fija en la parte superior -->
    <nav class="bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow-lg">

      <!-- Logo / Título de la app -->
      <div class="flex items-center gap-3">
        <span class="text-2xl">🦸</span>
        <span class="text-xl font-bold tracking-wide">Superhero Pentathlon</span>
      </div>

      <!-- Links de navegación -->
      <div class="flex gap-4">

        <!-- routerLink navega a la ruta indicada sin recargar la página -->
        <!-- routerLinkActive añade las clases CSS cuando estamos en esa ruta -->
        <a
          routerLink="/heroes"
          routerLinkActive="bg-indigo-600"
          class="px-4 py-2 rounded-lg transition-colors hover:bg-gray-700 font-medium">
          🦸 Héroes
        </a>

        <a
          routerLink="/simulator"
          routerLinkActive="bg-indigo-600"
          class="px-4 py-2 rounded-lg transition-colors hover:bg-gray-700 font-medium">
          ⚡ Simulador
        </a>

      </div>
    </nav>
  `
})
export class NavbarComponent { }