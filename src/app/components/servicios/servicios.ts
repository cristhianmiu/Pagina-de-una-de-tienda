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
    descripcion: 'Creamos sitios modernos, rápidos y responsivos.',
    imagen: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    titulo: 'Aplicaciones Móviles',
    descripcion: 'Apps Android y iOS con alto rendimiento.',
    imagen: 'https://images.pexels.com/photos/5077043/pexels-photo-5077043.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    titulo: 'Consultoría Tecnológica',
    descripcion: 'Te ayudamos a elegir y aplicar la mejor tecnología.',
    imagen: 'https://images.pexels.com/photos/3183171/pexels-photo-3183171.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    titulo: 'Diseño UX/UI',
    descripcion: 'Diseños centrados en el usuario para mejorar conversión y experiencia.',
    imagen: 'https://images.pexels.com/photos/3183170/pexels-photo-3183170.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    titulo: 'E-commerce',
    descripcion: 'Tiendas online seguras, escalables y optimizadas para ventas.',
    imagen: 'https://images.pexels.com/photos/3944388/pexels-photo-3944388.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    titulo: 'Marketing Digital',
    descripcion: 'Estrategias digitales para aumentar tu visibilidad y ventas.',
    imagen: 'https://images.pexels.com/photos/3184297/pexels-photo-3184297.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    titulo: 'SEO Profesional',
    descripcion: 'Optimización para motores de búsqueda y mejor posicionamiento.',
    imagen: 'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    titulo: 'Soporte y Mantenimiento',
    descripcion: 'Soporte técnico continuo y mantenimiento de sistemas.',
    imagen: 'https://images.pexels.com/photos/396547/pexels-photo-396547.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];
}
