// ============================================
// api-key.service.ts - Gestión de la API Key
// ============================================
// Los servicios en Angular son clases que contienen lógica
// reutilizable. Se pueden inyectar en cualquier componente.
// El decorador @Injectable los registra en el sistema de
// inyección de dependencias de Angular.

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
    providedIn: 'root' // Disponible en toda la aplicación sin importarlo en ningún módulo
})
export class ApiKeyService {

    // URL base de la API
    private readonly API_URL = 'https://codetest-api.applivery.io';

    // Clave donde guardaremos la apiKey en el localStorage del navegador
    // localStorage permite guardar datos que persisten aunque cerremos el navegador
    private readonly STORAGE_KEY = 'superheroes_api_key';

    // HttpClient es el servicio de Angular para hacer peticiones HTTP
    // Lo inyectamos en el constructor para poder usarlo
    constructor(private http: HttpClient) { }

    // Comprueba si ya tenemos una apiKey guardada en localStorage
    hasApiKey(): boolean {
        return !!localStorage.getItem(this.STORAGE_KEY);
    }

    // Devuelve la apiKey guardada, o null si no existe
    getApiKey(): string | null {
        return localStorage.getItem(this.STORAGE_KEY);
    }

    // Llama a la API para crear una nueva apiKey y la guarda en localStorage
    // Devuelve un Observable (es como una promesa, pero más potente)
    createApiKey(): Observable<any> {
        return this.http.post(`${this.API_URL}/api-keys`, {}).pipe(
            // tap nos permite ejecutar código sin modificar el valor del Observable
            tap((response: any) => {
                // Guardamos el id de la apiKey en localStorage
                localStorage.setItem(this.STORAGE_KEY, response.id);
            })
        );
    }

    // Elimina la apiKey del localStorage
    clearApiKey(): void {
        localStorage.removeItem(this.STORAGE_KEY);
    }
}