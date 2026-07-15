import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { routeItem } from '../../components/sidebar/menu-item/menu-item.component';
import { SideMenuComponent } from '../../components/sidebar/side-menu/side-menu.component';
import { AdminDirective } from '../../core/directives/admin.directive';
@Component({
  selector: 'app-aside',
  standalone: true, //se hizo true para q jale en todos lados
  imports: [CommonModule, SideMenuComponent, AdminDirective],
  templateUrl: './aside.component.html',
  styleUrl: './aside.component.css',
})
export class AsideComponent {
  sideBarOpen: boolean = true; //para saber si nuestra barra está puesta o no (empieza cerrada)

  routes: routeItem[] = [
    { title: 'Inicio', route: '', textColor:"green" },
    { title: 'Productos', route: '/products' },
  ];
  adminRoutes: routeItem[] = [
    { title: 'Productos', route: '/admin/products' },
    { title: 'Usuarios', route: '/admin/users' },
    { title: 'Categorias', route: '/admin/categories' },
    { title: 'Compras', route: '/admin/purchases' },
  ];
}
