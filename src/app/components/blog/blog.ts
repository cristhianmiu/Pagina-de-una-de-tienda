import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-blog',
  imports: [ CommonModule],
  templateUrl: './blog.html',
  styleUrl: './blog.scss',
})
export class Blog {
  posts = [
{
title: 'Primer artículo',
content: 'Este es el contenido del primer post de ejemplo.',
date: '2025-11-22'
},
{
title: 'Segundo artículo',
content: 'Contenido del segundo artículo del blog.',
date: '2025-11-21'
}
];

}
