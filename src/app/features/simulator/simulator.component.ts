// ============================================
// simulator.component.ts - Simulador Pentatlón
// ============================================
// Este componente permite seleccionar 3 superhéroes
// y calcular la clasificación final del Pentatlón
// tras pasar las 5 pruebas.

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Hero } from '../../core/models/hero.model';
import { HeroService } from '../../core/services/hero.service';

// Interfaz para representar el resultado de una prueba
interface TrialResult {
  heroId: string;
  value: number;    // Valor calculado en la prueba
  points: number;   // Puntos obtenidos (5, 3 o 1)
}

// Interfaz para la clasificación final de cada héroe
interface FinalScore {
  hero: Hero;
  totalPoints: number;
  trialPoints: number[];  // Puntos obtenidos en cada prueba
  medal: '🥇' | '🥈' | '🥉' | '';
}

@Component({
  selector: 'app-simulator',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './simulator.component.html',
})
export class SimulatorComponent implements OnInit {

  // Lista de todos los héroes disponibles
  allHeroes: Hero[] = [];

  // Los 3 héroes seleccionados para el Pentatlón (null = no seleccionado)
  selectedHeroes: (Hero | null)[] = [null, null, null];

  // Resultados finales tras calcular el Pentatlón
  finalScores: FinalScore[] = [];

  // Controla si ya se han calculado los resultados
  calculated = false;

  loading = true;
  error = '';

  // Nombres de las 5 pruebas para mostrar en la tabla
  trialNames = [
    '🏙️ Trepar Rascacielos',
    '😂 Contar Chiste',
    '🎯 Tiro al Villano',
    '💨 200km Lisos',
    '🐱 Rescate de Gatitos'
  ];

  constructor(private heroService: HeroService) { }

  ngOnInit(): void {
    this.loadHeroes();
  }

  loadHeroes(): void {
    this.heroService.getHeroes().subscribe({
      next: (response) => {
        this.allHeroes = response || [];
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al cargar los héroes';
        this.loading = false;
      }
    });
  }

  // Selecciona un héroe para uno de los 3 slots
  selectHero(slot: number, heroId: string): void {
    // Buscamos el héroe por su id en la lista
    const hero = this.allHeroes.find(h => h.id === heroId) || null;
    this.selectedHeroes[slot] = hero;
    // Reseteamos los resultados si cambia la selección
    this.calculated = false;
    this.finalScores = [];
  }

  // Comprueba si los 3 slots tienen héroes distintos seleccionados
  canCalculate(): boolean {
    const [h1, h2, h3] = this.selectedHeroes;
    if (!h1 || !h2 || !h3) return false;
    // Verificamos que no haya héroes repetidos
    return h1.id !== h2.id && h1.id !== h3.id && h2.id !== h3.id;
  }

  // ============================================
  // LÓGICA DEL PENTATLÓN
  // ============================================

  // Asigna puntos según la posición: 1º→5pts, 2º→3pts, 3º→1pt
  private assignPoints(values: number[]): number[] {
    // Creamos array con índice para poder ordenar sin perder la posición
    const indexed = values.map((value, index) => ({ value, index }));
    // Ordenamos de mayor a menor valor
    const sorted = [...indexed].sort((a, b) => b.value - a.value);

    const points = new Array(3).fill(0);
    points[sorted[0].index] = 5; // Oro
    points[sorted[1].index] = 3; // Plata
    points[sorted[2].index] = 1; // Bronce
    return points;
  }

  // PRUEBA 1: Trepar rascacielos
  // Fórmula: (Fuerza x 4) - (Peso x 2)
  private trial1(heroes: Hero[]): number[] {
    return heroes.map(h =>
      (h.attributes.strength * 4) - (h.attributes.weight * 2)
    );
  }

  // PRUEBA 2: Contar chiste
  // Fórmula: (Carisma²) - (suma del carisma de los oponentes)
  private trial2(heroes: Hero[]): number[] {
    const totalCarisma = heroes.reduce((sum, h) => sum + h.attributes.charisma, 0);
    return heroes.map(h => {
      const opponentsCarisma = totalCarisma - h.attributes.charisma;
      return Math.pow(h.attributes.charisma, 2) - opponentsCarisma;
    });
  }

  // PRUEBA 3: Tiro al villano
  // Fórmula: (Agilidad + Fuerza) + (si va último en clasificación actual, +5, sino 0)
  private trial3(heroes: Hero[], currentPoints: number[]): number[] {
    // Determinamos quién va último según los puntos acumulados hasta ahora
    const minPoints = Math.min(...currentPoints);
    return heroes.map((h, i) => {
      const isLast = currentPoints[i] === minPoints;
      return (h.attributes.agility + h.attributes.strength) + (isLast ? 5 : 0);
    });
  }

  // PRUEBA 4: 200km lisos
  // Fórmula: (Agilidad x 4) + (Resistencia x 2) + (si ganó la prueba anterior, +10, sino -1)
  private trial4(heroes: Hero[], trial3Points: number[]): number[] {
    return heroes.map((h, i) => {
      const wonTrial3 = trial3Points[i] === 5; // 5 puntos = ganó la prueba 3
      return (h.attributes.agility * 4) + (h.attributes.endurance * 2) + (wonTrial3 ? 10 : -1);
    });
  }

  // PRUEBA 5: Rescate de cien gatitos
  // Fórmula: (Agilidad x 2) + (si ganó al menos 2 pruebas, +5, sino 0)
  private trial5(heroes: Hero[], allTrialPoints: number[][]): number[] {
    return heroes.map((h, i) => {
      // Contamos cuántas pruebas ganó este héroe (5 puntos = ganó esa prueba)
      const winsCount = allTrialPoints.filter(trialPts => trialPts[i] === 5).length;
      return (h.attributes.agility * 2) + (winsCount >= 2 ? 5 : 0);
    });
  }

  // Método principal que ejecuta las 5 pruebas y calcula la clasificación
  calculate(): void {
    if (!this.canCalculate()) return;

    const heroes = this.selectedHeroes as Hero[];

    // Acumulamos los puntos de cada héroe prueba a prueba
    let accumulatedPoints = [0, 0, 0];
    const allTrialPoints: number[][] = [];

    // --- PRUEBA 1 ---
    const values1 = this.trial1(heroes);
    const points1 = this.assignPoints(values1);
    accumulatedPoints = accumulatedPoints.map((p, i) => p + points1[i]);
    allTrialPoints.push(points1);

    // --- PRUEBA 2 ---
    const values2 = this.trial2(heroes);
    const points2 = this.assignPoints(values2);
    accumulatedPoints = accumulatedPoints.map((p, i) => p + points2[i]);
    allTrialPoints.push(points2);

    // --- PRUEBA 3 (necesita puntos acumulados para saber quién va último) ---
    const values3 = this.trial3(heroes, accumulatedPoints);
    const points3 = this.assignPoints(values3);
    accumulatedPoints = accumulatedPoints.map((p, i) => p + points3[i]);
    allTrialPoints.push(points3);

    // --- PRUEBA 4 (necesita saber quién ganó la prueba 3) ---
    const values4 = this.trial4(heroes, points3);
    const points4 = this.assignPoints(values4);
    accumulatedPoints = accumulatedPoints.map((p, i) => p + points4[i]);
    allTrialPoints.push(points4);

    // --- PRUEBA 5 (necesita saber cuántas pruebas ganó cada héroe) ---
    const values5 = this.trial5(heroes, allTrialPoints);
    const points5 = this.assignPoints(values5);
    accumulatedPoints = accumulatedPoints.map((p, i) => p + points5[i]);
    allTrialPoints.push(points5);

    // Construimos la clasificación final ordenada de mayor a menor puntuación
    const scores: FinalScore[] = heroes.map((hero, i) => ({
      hero,
      totalPoints: accumulatedPoints[i],
      trialPoints: allTrialPoints.map(tp => tp[i]),
      medal: '' as ''
    }));

    // Ordenamos por puntuación y asignamos medallas
    scores.sort((a, b) => b.totalPoints - a.totalPoints);
    scores[0].medal = '🥇';
    scores[1].medal = '🥈';
    scores[2].medal = '🥉';

    this.finalScores = scores;
    this.calculated = true;
  }
}