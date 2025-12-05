import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Contactos } from './contactos/contactos';


@Component({
  standalone:true,
  selector: 'app-root',
  imports: [RouterOutlet,  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('P-TS');
}
