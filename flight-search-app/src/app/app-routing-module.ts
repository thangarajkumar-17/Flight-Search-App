import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { FlightSearchPage } from './features/flights/pages/flight-search-page/flight-search-page';

import { FlightDetailsPage } from './features/flights/pages/flight-details-page/flight-details-page';

const routes: Routes = [
  {
    path: '',
    component: FlightSearchPage
  },
  {
    path: 'flight/:id',
    component: FlightDetailsPage
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}