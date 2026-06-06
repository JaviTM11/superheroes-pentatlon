// ============================================
// hero.service.ts - Gestión de Superhéroes
// ============================================

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Hero, HeroPayload } from '../models/hero.model';
import { ApiKeyService } from './api-key.service';

@Injectable({
    providedIn: 'root'
})
export class HeroService {

    private readonly API_URL = 'https://codetest-api.applivery.io';

    // Clave para guardar las imágenes en localStorage
    private readonly IMAGES_KEY = 'superheroes_images';

    constructor(
        private http: HttpClient,
        private apiKeyService: ApiKeyService
    ) { }

    private getHeaders(): HttpHeaders {
        return new HttpHeaders({
            'Authorization': this.apiKeyService.getApiKey() || ''
        });
    }

    // Guarda la imagen de un héroe en localStorage usando su id como clave
    saveImageLocally(heroId: string, image: string): void {
        const images = this.getLocalImages();
        images[heroId] = image;
        localStorage.setItem(this.IMAGES_KEY, JSON.stringify(images));
    }

    // Obtiene todas las imágenes guardadas localmente
    getLocalImages(): { [key: string]: string } {
        const data = localStorage.getItem(this.IMAGES_KEY);
        return data ? JSON.parse(data) : {};
    }

    // Obtiene la imagen de un héroe por su id
    getLocalImage(heroId: string): string {
        return this.getLocalImages()[heroId] || '';
    }

    // Elimina la imagen local de un héroe
    removeLocalImage(heroId: string): void {
        const images = this.getLocalImages();
        delete images[heroId];
        localStorage.setItem(this.IMAGES_KEY, JSON.stringify(images));
    }

    // GET - Obtiene la lista completa y le añade las imágenes locales
    getHeroes(): Observable<any> {
        return this.http.get(
            `${this.API_URL}/pentathlon/heroes`,
            { headers: this.getHeaders() }
        ).pipe(
            tap((heroes: any) => {
                // A cada héroe le añadimos su imagen desde localStorage
                const images = this.getLocalImages();
                heroes.forEach((hero: Hero) => {
                    hero.image = images[hero.id] || '';
                });
            })
        );
    }

    // GET - Obtiene un héroe por id y le añade su imagen local
    getHeroById(id: string): Observable<any> {
        return this.http.get(
            `${this.API_URL}/pentathlon/heroes/${id}`,
            { headers: this.getHeaders() }
        ).pipe(
            tap((hero: any) => {
                hero.image = this.getLocalImage(id);
            })
        );
    }

    // POST - Crea un héroe y guarda su imagen localmente
    createHero(hero: HeroPayload): Observable<any> {
        return this.http.post(
            `${this.API_URL}/pentathlon/heroes`,
            hero,
            { headers: this.getHeaders() }
        ).pipe(
            tap((response: any) => {
                // Guardamos la imagen usando el id que nos devuelve la API
                if (hero.image) {
                    this.saveImageLocally(response.id, hero.image);
                }
            })
        );
    }

    // PUT - Actualiza un héroe y actualiza su imagen localmente
    updateHero(id: string, hero: HeroPayload): Observable<any> {
        return this.http.put(
            `${this.API_URL}/pentathlon/heroes/${id}`,
            hero,
            { headers: this.getHeaders() }
        ).pipe(
            tap(() => {
                if (hero.image) {
                    this.saveImageLocally(id, hero.image);
                }
            })
        );
    }

    // DELETE - Elimina un héroe y borra su imagen local
    deleteHero(id: string): Observable<any> {
        return this.http.delete(
            `${this.API_URL}/pentathlon/heroes/${id}`,
            { headers: this.getHeaders() }
        ).pipe(
            tap(() => {
                this.removeLocalImage(id);
            })
        );
    }
}