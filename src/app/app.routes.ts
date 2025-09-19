import { RouterModule, Routes } from '@angular/router';
import { BookingPage } from './component/booking-page/booking-page';
import { Home } from './component/home/home';
import { StylistDirectoryComponent } from './component/stylist-directory-component/stylist-directory-component';
import { NgModule } from '@angular/core';
import { ServiceListingPageComponent } from './component/service-listing-page-component/service-listing-page-component';

export const routes: Routes = [
  { path: '', component:Home },
  { path: 'services', component:ServiceListingPageComponent},
  { path: 'stylists', component:StylistDirectoryComponent },
  { path: 'booking', component:BookingPage },
  { path: '**', redirectTo: '' }
];
