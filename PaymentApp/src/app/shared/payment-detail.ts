import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class PaymentDetail {

  url: string = environment.apiBaseUrl + '/PaymentDetail';
  constructor(private http: HttpClient) {}

  refreshList() {
    return this.http.get(this.url)
    .subscribe({
      next: (result) => {
        console.log(result);
      },
      error: (err) => {
        console.error('Error fetching payment details', err);
      }
    });
  }
}
