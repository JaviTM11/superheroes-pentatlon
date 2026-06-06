// ============================================
// hero-form.component.ts - Formulario de héroe
// ============================================
// Este componente sirve tanto para CREAR un nuevo héroe
// como para EDITARLO. Detecta si estamos editando
// comprobando si hay un :id en la URL.

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { HeroService } from '../../../core/services/hero.service';

@Component({
  selector: 'app-hero-form',
  standalone: true,
  // ReactiveFormsModule permite usar formularios reactivos (más potentes que los template-driven)
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './hero-form.component.html',
})
export class HeroFormComponent implements OnInit {

  // FormGroup representa el formulario completo con todos sus campos
  heroForm!: FormGroup;

  // Si estamos editando, guardamos el id del héroe
  heroId: string | null = null;

  // true si estamos editando, false si estamos creando
  isEditing = false;

  // Para mostrar spinner mientras cargamos/guardamos
  loading = false;
  saving = false;

  // Mensaje de error
  error = '';

  // Preview de la imagen seleccionada en base64
  imagePreview: string = '';

  constructor(
    // FormBuilder facilita la creación de formularios reactivos
    private fb: FormBuilder,
    private heroService: HeroService,
    private router: Router,
    // ActivatedRoute nos da acceso a los parámetros de la URL actual (:id)
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.buildForm();
    this.checkIfEditing();
  }

  // Construye la estructura del formulario con sus validaciones
  buildForm(): void {
    this.heroForm = this.fb.group({
      // Validators.required → el campo no puede estar vacío
      // Validators.minLength → mínimo de caracteres
      name: ['', [Validators.required, Validators.minLength(3)]],
      image: ['', Validators.required],

      // Grupo de atributos - cada uno entre 0 y 10
      attributes: this.fb.group({
        // Validators.min y Validators.max limitan el rango del número
        agility: [5, [Validators.required, Validators.min(0), Validators.max(10)]],
        strength: [5, [Validators.required, Validators.min(0), Validators.max(10)]],
        weight: [5, [Validators.required, Validators.min(0), Validators.max(10)]],
        endurance: [5, [Validators.required, Validators.min(0), Validators.max(10)]],
        charisma: [5, [Validators.required, Validators.min(0), Validators.max(10)]],
      })
    });
  }

  // Comprueba si hay un :id en la URL para saber si editamos o creamos
  checkIfEditing(): void {
    // paramMap contiene los parámetros dinámicos de la URL
    this.heroId = this.route.snapshot.paramMap.get('id');

    if (this.heroId) {
      this.isEditing = true;
      this.loadHero(this.heroId);
    }
  }

  // Carga los datos del héroe a editar y rellena el formulario
  loadHero(id: string): void {
    this.loading = true;
    this.heroService.getHeroById(id).subscribe({
      next: (response) => {
        const hero = response;
        // patchValue rellena el formulario con los datos del héroe
        this.heroForm.patchValue({
          name: hero.name,
          image: hero.image,
          attributes: hero.attributes
        });
        this.imagePreview = hero.image;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al cargar el héroe';
        this.loading = false;
      }
    });
  }

  // Maneja la selección de imagen y la convierte a base64
  onImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    // FileReader permite leer archivos del sistema del usuario
    const reader = new FileReader();

    // Se ejecuta cuando FileReader termina de leer el archivo
    reader.onload = () => {
      const base64 = reader.result as string;
      this.imagePreview = base64;
      // Guardamos el base64 en el campo image del formulario
      this.heroForm.patchValue({ image: base64 });
    };

    // Iniciamos la lectura del archivo como base64
    reader.readAsDataURL(file);
  }

  // Devuelve un campo del formulario para acceder a sus propiedades (valid, errors...)
  getField(name: string) {
    return this.heroForm.get(name);
  }

  // Devuelve un campo del grupo attributes
  getAttr(name: string) {
    return this.heroForm.get('attributes.' + name);
  }

  // Se ejecuta al enviar el formulario
  onSubmit(): void {
    // Si el formulario tiene errores de validación, no enviamos
    if (this.heroForm.invalid) {
      // markAllAsTouched muestra todos los errores visualmente
      this.heroForm.markAllAsTouched();
      return;
    }

    this.saving = true;
    const payload = this.heroForm.value;

    if (this.isEditing && this.heroId) {
      // Modo edición: llamamos a updateHero
      this.heroService.updateHero(this.heroId, payload).subscribe({
        next: () => this.router.navigate(['/heroes']),
        error: () => {
          this.error = 'Error al actualizar el héroe';
          this.saving = false;
        }
      });
    } else {
      // Modo creación: llamamos a createHero
      this.heroService.createHero(payload).subscribe({
        next: () => this.router.navigate(['/heroes']),
        error: () => {
          this.error = 'Error al crear el héroe';
          this.saving = false;
        }
      });
    }
  }

  // Vuelve al listado sin guardar
  goBack(): void {
    this.router.navigate(['/heroes']);
  }
}