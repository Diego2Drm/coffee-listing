import { Component, inject, signal } from '@angular/core';
import { CoffeeService } from '../../services/coffee-service';
import { Card } from '../card/card';
import { Coffee } from '../../interfaces/coffee';

@Component({
  selector: 'app-collections',
  standalone: true,
  imports: [Card],
  templateUrl: './collections.html',
  styleUrl: './collections.scss',
})
export class Collections {
  // constructor(public coffeeService: CoffeeService) { }
  private coffeesListService = inject(CoffeeService);
  coffeesList = signal<Coffee[]>([]);
  isLoading = signal<boolean>(true);
  activeFilter = signal<'all' | 'available'>('all');

  constructor() {
    this.getCoffeesList();
  }

  getCoffeesList(): void {
    this.activeFilter.set('all')
    this.isLoading.set(true);
    this.coffeesListService.getCoffeesList().subscribe({
      next: (data) => {
        this.coffeesList.set(data);
        this.isLoading.set(false)
      },
      error: (err) => {
        console.error(err)
      },
    })
  }

  getCoffeesListFilter(): void {
    this.activeFilter.set('available');
    this.isLoading.set(true)

    this.coffeesListService.getCoffeesList().subscribe({
      next: (data) => {
        const filter = data.filter(coffee => coffee.available === true)
        this.coffeesList.set(filter);
        this.isLoading.set(false)
      },
      error: (err) => {
        console.error(err)
      },
    })
  }

}
