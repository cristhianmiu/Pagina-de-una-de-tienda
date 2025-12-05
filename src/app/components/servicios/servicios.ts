import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  standalone:true,
  selector: 'app-servicios',
  imports: [CommonModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.scss',
})
export class Servicios {
  servicios = [
{
titulo: 'Desarrollo Web',
descripcion: 'Creamos sitios modernos, rápidos y responsivos.'
},
{
titulo: 'Aplicaciones Móviles',
descripcion: 'Apps Android y iOS con alto rendimiento.'
},
{
titulo: 'Consultoría Tecnológica',
descripcion: 'Te ayudamos a elegir y aplicar la mejor tecnología.'
}
];

}
