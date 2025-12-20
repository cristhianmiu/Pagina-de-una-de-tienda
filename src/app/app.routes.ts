import { Routes } from '@angular/router';

import { Components } from './components/components';
import { PRODUCTO } from './components/producto/producto';
import { Servicios } from './components/servicios/servicios';
import { Blog } from './components/blog/blog';
import { Contactos } from './contactos/contactos';

export const routes: Routes = [
    { path: '', component: Components },
    { path: 'producto', component: PRODUCTO },
    { path: 'servicio', component: Servicios },
    { path: 'blog', component: Blog },
    { path: 'contacto', component: Contactos },
];
