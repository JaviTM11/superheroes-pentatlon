// ============================================
// app.config.ts - Configuración global de la app
// ============================================
// Este archivo configura los servicios globales que
// necesita toda la aplicación para funcionar.

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [

    // Optimiza la detección de cambios de Angular agrupándolos
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Registra el sistema de rutas con las rutas que definamos en app.routes.ts
    provideRouter(routes),

    // Registra HttpClient para poder hacer peticiones HTTP desde cualquier servicio
    // Sin esto, no podríamos usar HttpClient en nuestros servicios
    provideHttpClient()

  ]
};