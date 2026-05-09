import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'folder/inbox',
    pathMatch: 'full',
  },
  {
    path: 'folder/:id',
    loadComponent: () =>
      import('./folder/folder.page').then((m) => m.FolderPage),
  },
  {
    path: 'alta-producto',
    loadComponent: () => import('./pages/alta-producto/alta-producto.page').then( m => m.AltaProductoPage)
  },
  {
    path: 'lista-productos',
    loadComponent: () => import('./pages/lista-productos/lista-productos.page').then( m => m.ListaProductosPage)
  },
  {
    path: 'alta-empleados',
    loadComponent: () => import('./pages/alta-empleados/alta-empleados.page').then( m => m.AltaEmpleadosPage)
  },
  {
    path: 'lista-empleados',
    loadComponent: () => import('./pages/lista-empleados/lista-empleados.page').then( m => m.ListaEmpleadosPage)
  },
];
