import { Component, input } from '@angular/core';
import { Coffee } from '../../interfaces/coffee';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  coffee = input<Coffee>();
}
