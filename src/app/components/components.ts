import { Component } from '@angular/core';
import { Header } from './header/header';
import { Home } from "./home/home";
import { Footer } from './footer/footer';

@Component({
  selector: 'app-components',
  imports: [Header, Home, Footer, ],
  templateUrl: './components.html',
  styleUrl: './components.scss',
})
export class Components {

}
