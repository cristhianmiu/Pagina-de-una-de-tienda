import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
interface BlogPost {
  title: string;
  content: string;
  date: string;
  image: string;
}


@Component({
  standalone: true,
  selector: 'app-blog',
  imports: [ CommonModule],
  templateUrl: './blog.html',
  styleUrl: './blog.scss',
})
export class Blog {
  blogPosts: BlogPost[] = [
    {
      title: 'Cómo mejoramos el rendimiento de un e-commerce en un 60%',
      content: 'Trabajamos con una tienda online que tenía tiempos de carga superiores a 6 segundos. Optimizamos imágenes, aplicamos lazy loading, mejoramos el SEO técnico y migramos a un hosting optimizado. El resultado fue una reducción del tiempo de carga a menos de 2.5 segundos y un aumento del 35% en conversiones.',
      date: '2025-11-22',
      image: 'https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=900&q=80'
    },
    {
      title: 'Caso real: Desarrollo de una aplicación móvil para delivery',
      content: 'Desarrollamos una app híbrida para Android e iOS enfocada en delivery local. Implementamos geolocalización, notificaciones push y pagos digitales. En los primeros 3 meses, la app alcanzó más de 5,000 descargas y una calificación promedio de 4.6 estrellas.',
      date: '2025-11-21',
      image: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=900&q=80'
    },
    {
      title: 'Rediseño UX/UI que duplicó la tasa de conversión',
      content: 'Un cliente del sector servicios tenía una web con alta tasa de rebote. Rediseñamos la experiencia de usuario, simplificamos formularios y mejoramos la jerarquía visual.',
      date: '2025-11-18',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=80'
    },
    {
      title: 'Implementación de SEO técnico para una empresa local',
      content: 'Se corrigieron errores de indexación, se mejoró la estructura semántica y se optimizaron metadatos. En 90 días, el tráfico orgánico creció un 70%.',
      date: '2025-11-15',
      image: 'https://images.unsplash.com/photo-1562577309-2592ab84b1bc?auto=format&fit=crop&w=900&q=80'
    },
    {
      title: 'Automatización de procesos internos con tecnología web',
      content: 'Desarrollamos un sistema web interno que redujo tareas manuales en un 50% y mejoró la eficiencia operativa.',
      date: '2025-11-10',
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80'
    },
    {
      title: 'Migración de un sistema legacy a una arquitectura moderna',
      content: 'Migramos una aplicación antigua a Angular y servicios REST, mejorando seguridad y mantenibilidad.',
      date: '2025-11-07',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80'
    }
  ];
}
