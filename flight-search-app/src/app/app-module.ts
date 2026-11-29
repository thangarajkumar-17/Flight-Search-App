import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FlightSearchPage } from './features/flights/pages/flight-search-page/flight-search-page';
import { SearchForm } from './features/flights/components/search-form/search-form';
import { FlightList } from './features/flights/components/flight-list/flight-list';
import { FlightCard } from './features/flights/components/flight-card/flight-card';
import { FlightFilter } from './features/flights/components/flight-filter/flight-filter';
import { FlightDetailsPage } from './features/flights/pages/flight-details-page/flight-details-page';

@NgModule({
  declarations: [
    App,
    FlightSearchPage,
    SearchForm,
    FlightList,
    FlightCard,
    FlightFilter,
    FlightDetailsPage,
  ],
  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
