import { Component } from '@angular/core';
import { Card } from '../card/card';
import { CoffeeService } from '../../services/coffee-service';

@Component({
  selector: 'app-collections',
  standalone: true,
  imports: [Card],
  templateUrl: './collections.html',
  styleUrl: './collections.scss',
})
export class Collections {
  constructor(public coffeeService: CoffeeService) { }

}
