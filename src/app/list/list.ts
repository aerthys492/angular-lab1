import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})

export class ListComponent {

  // lista przechowywanych elementów
  items: string[] = [];

  // wartość z pola tekstowego
  newItem: string = '';

  constructor() {}

  // Dodaje wartość z pola tekstowego do listy
  addItem(): void {
    const trimmed = this.newItem.trim();
    if (trimmed.length > 0) {
      this.items.push(trimmed);
      this.newItem = ''; // wyczyść pole po dodaniu
    }
  }

  // Usuwa element o podanym indeksie z listy
  removeItem(index: number): void {
    if (index >= 0 && index < this.items.length) {
      this.items.splice(index, 1);
    }
  }
}

