import { Component } from '@angular/core';
import { Home } from './home/home';

@Component({
  selector: 'app-components',
  standalone: true,
  imports: [Home],
  templateUrl: './components.html',
  styleUrls: ['./components.scss'],
})
export class Components {}