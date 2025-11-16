import { Routes } from '@angular/router';
import {routerGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    {path:'', redirectTo:'home', pathMatch:'full'},    
    {path:'', loadComponent:()=>import('./pages/components/home/home.component').then(m=>m.HomeComponent)},
    {path:'auth', loadChildren:()=>import('./auth/auth.module').then(m=>m.AuthModule)},
    {path:'wishlist', loadComponent:()=>import('./shared/wishlist/wish.component').then(m=>m.WishListComponent)},
    {path:'addtoCart', loadComponent:()=>import('./shared/add-to-cart/add-to-cart.component').then(m=>m.AddToCartComponent)}
  
];
