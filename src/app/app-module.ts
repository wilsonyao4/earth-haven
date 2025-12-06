import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing-module';
import { AppComponent } from './app';

import { HomeComponent } from './components/home/home';
import { AboutComponent } from './components/about/about';
import { ProductsComponent } from './components/products/products';
import { EmployeeDirectoryComponent } from './components/employee-directory/employee-directory';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutComponent,
    ProductsComponent,
    EmployeeDirectoryComponent,
    PageNotFoundComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }