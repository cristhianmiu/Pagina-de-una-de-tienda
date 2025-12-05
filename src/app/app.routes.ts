import { Routes } from '@angular/router';
import { PRODUCTO } from './components/producto/producto';
import { Components } from './components/components';
import { Blog } from './components/blog/blog';
import { Servicios } from './components/servicios/servicios';
import { Contactos } from './contactos/contactos';

export const routes: Routes = [
    {path:"", component:Components},
    {path:"producto", component:PRODUCTO},
    {path:"servicio", component:Servicios},
    {path:"blog", component:Blog},
    {path:"contacto", component:Contactos},
];
