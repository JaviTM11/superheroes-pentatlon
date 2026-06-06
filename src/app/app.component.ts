// ============================================
// app.component.ts - Componente raíz
// ============================================
// Es el componente principal de la aplicación.
// Contiene la navbar y el router-outlet donde
// se cargarán el resto de componentes según la ruta.

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  // Importamos los componentes y directivas que usamos en el template
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <!-- Contenedor principal que ocupa toda la altura de la pantalla -->
    <div class="min-h-screen bg-gray-100">

      <!-- Barra de navegación (aparece en todas las páginas) -->
      <app-navbar />

      <!-- Contenido principal - aquí se carga el componente de la ruta activa -->
      <main class="container mx-auto px-4 py-8">
        <router-outlet />
      </main>

    </div>
  `
})
export class AppComponent { }