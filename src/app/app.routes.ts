import { Routes } from '@angular/router';
import { Pedido } from './Componentes/pedido/pedido';
import { usuario } from './Componentes/usuario/usuario';
import { Login } from './Componentes/login/login';
import { Registro } from './Componentes/registro/registro';
import { Menu } from './Componentes/menu/menu';

export const routes: Routes = [
    {path: '', redirectTo:'Login', pathMatch:'full'},
    {path: 'Login', component:Login},
    {path: 'pedido', component: Pedido},
    {path: 'usuario', component:usuario},
    {path: 'registro', component: Registro},
    {path: 'menu', component:Menu},
    {path:'', redirectTo:'Login', pathMatch:'full'}
];
