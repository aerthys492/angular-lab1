import { Component, Input } from '@angular/core';
import { RandomService } from '../random';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class RandomComponent {

  // wartość wejściowa komponentu – maksymalna losowana wartość
  @Input() max: number = 100;

  // aktualnie wylosowana liczba (null = jeszcze nic nie wylosowano)
  currentRandom: number | null = null;

  constructor(private randomService: RandomService) {}

  // metoda wywoływana po kliknięciu przycisku
  generateRandom(): void {
    this.currentRandom = this.randomService.getRandom1toMax(this.max);
  }

  // tekstowy komentarz w zależności od tego, czy liczba jest ≤ czy > 0.5 * max
  get comment(): string {
    if (this.currentRandom === null) {
      return 'Jeszcze nie wylosowano liczby.';
    }

    const half = this.max / 2;

    if (this.currentRandom <= half) {
      return `Liczba ${this.currentRandom} jest mniejsza lub równa połowie maksymalnej wartości (${half}).`;
    } else {
      return `Liczba ${this.currentRandom} jest większa niż połowa maksymalnej wartości (${half}).`;
    }
  }

  // kolor komentarza: zielony, gdy liczba ≤ 0.5 * max, czerwony w przeciwnym wypadku
  get commentColor(): string {
    if (this.currentRandom === null) {
      return 'black'; // neutralny kolor przed pierwszym losowaniem
    }

    const half = this.max / 2;
    return this.currentRandom <= half ? 'green' : 'red';
  }

}
