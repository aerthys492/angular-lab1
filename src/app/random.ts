import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RandomService {

  // publiczna metoda zwracająca liczbę losową 1..max
    getRandom1toMax(max: number): number {
      if (max <= 0 || !Number.isFinite(max)) {
        throw new Error('Parametr max musi być dodatnią liczbą większą od zera.');
      }

      // Math.random() zwraca [0, 1), mnożymy przez max i zaokrąglamy w górę do najbliższej liczby całkowitej
      return Math.floor(Math.random() * max) + 1;
    }

}
