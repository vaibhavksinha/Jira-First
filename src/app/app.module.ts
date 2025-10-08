import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { CargoComponent } from './cargo/cargo.component';
import { FlightsComponent } from './flights/flights.component';
import { BookingComponent } from './booking/booking.component';

const routes: Routes = [
  { path: 'cargo', component: CargoComponent },
  { path: 'flights', component: FlightsComponent },
  { path: 'booking', component: BookingComponent },
  { path: '', redirectTo: '/booking', pathMatch: 'full' }
];

@NgModule({
  declarations: [
    AppComponent,
    CargoComponent,
    FlightsComponent,
    BookingComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }