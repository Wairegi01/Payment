import { Component, signal } from '@angular/core';
import { PaymentDetails } from './payment-details/payment-details';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [PaymentDetails,  CommonModule, HttpClientModule],
  templateUrl: './app.html',
  styles: [],
})
export class App {
  protected readonly title = signal('PaymentApp');
}
