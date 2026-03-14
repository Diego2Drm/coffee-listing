import { Component } from '@angular/core';
import { Card } from '../card/card';

@Component({
  selector: 'app-collections',
  standalone: true,
  imports: [Card],
  templateUrl: './collections.html',
  styleUrl: './collections.scss',
})
export class Collections {

}
