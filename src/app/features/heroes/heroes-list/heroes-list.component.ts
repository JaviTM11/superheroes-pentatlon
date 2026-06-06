// ============================================
// heroes-list.component.ts - Lista de héroes
// ============================================
// Este componente muestra todos los superhéroes,
// permite crear nuevos, editarlos y eliminarlos.
// También gestiona la creación de la ApiKey si
// no existe todavía.

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Hero } from '../../../core/models/hero.model';
import { HeroService } from '../../../core/services/hero.service';
import { ApiKeyService } from '../../../core/services/api-key.service';

@Component({
  selector: 'app-heroes-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './heroes-list.component.html',
})
export class HeroesListComponent implements OnInit {

  // Array que almacenará los héroes obtenidos de la API
  heroes: Hero[] = [];

  // Controla si estamos cargando datos (para mostrar un spinner)
  loading = true;

  // Almacena el mensaje de error si algo falla
  error = '';

  // Inyectamos los servicios que necesitamos en el constructor
  constructor(
    private heroService: HeroService,
    private apiKeyService: ApiKeyService,
    private router: Router
  ) { }

  // ngOnInit se ejecuta automáticamente cuando el componente se carga
  ngOnInit(): void {
    this.initializeApp();
  }

  // Comprueba si existe la ApiKey, si no la crea, luego carga los héroes
  initializeApp(): void {
    if (this.apiKeyService.hasApiKey()) {
      // Si ya tenemos ApiKey, cargamos los héroes directamente
      this.loadHeroes();
    } else {
      // Si no tenemos ApiKey, la creamos primero
      this.apiKeyService.createApiKey().subscribe({
        next: () => this.loadHeroes(),
        error: (err) => {
          this.error = 'Error al crear la API Key';
          this.loading = false;
        }
      });
    }
  }

  // Llama al servicio para obtener todos los héroes
  loadHeroes(): void {
    this.loading = true;
    this.heroService.getHeroes().subscribe({
      // next se ejecuta cuando la petición es exitosa
      next: (response) => {
        this.heroes = response || [];
        this.loading = false;
      },
      // error se ejecuta si hay algún problema
      error: (err) => {
        this.error = 'Error al cargar los héroes';
        this.loading = false;
      }
    });
  }

  // Navega al formulario de creación de héroe
  goToCreate(): void {
    this.router.navigate(['/heroes/new']);
  }

  // Navega al formulario de edición con el id del héroe
  goToEdit(id: string): void {
    this.router.navigate(['/heroes', id, 'edit']);
  }

  // Elimina un héroe tras pedir confirmación al usuario
  deleteHero(id: string, name: string): void {
    // confirm() muestra un diálogo nativo del navegador
    if (confirm(`¿Seguro que quieres eliminar a ${name}?`)) {
      this.heroService.deleteHero(id).subscribe({
        next: () => this.loadHeroes(), // Recargamos la lista tras borrar
        error: () => this.error = 'Error al eliminar el héroe'
      });
    }
  }
}