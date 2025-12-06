import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './components/home/home';
import { AboutComponent } from './components/about/about';
import { ProductsComponent } from './components/products/products';
import { EmployeeDirectoryComponent } from './components/employee-directory/employee-directory';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  
  { path: 'about', component: AboutComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'employees', component: EmployeeDirectoryComponent },
  
  { path: '**', component: PageNotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }