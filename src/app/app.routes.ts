import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register.page').then(m => m.RegisterPage)
  },
  {
    path: 'animal',
    loadComponent: () => import('./animal/animal.page').then(m => m.AnimalPage)
  },
  {
    path: 'add',
    loadComponent: () => import('./add/add.page').then(m => m.AddPage)
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./edit/edit.page').then(m => m.EditPage)
  },
  {
    path: 'delete/:id',
    loadComponent: () => import('./delete/delete.page').then(m => m.DeletePage)
  },
];
