import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL, CreateResult } from '../api';
import { Customer, NewCustomer } from './customer';

@Service()
export class CustomerService {
  private readonly http = inject(HttpClient);

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${API_BASE_URL}/customers`);
  }

  createCustomer(customer: NewCustomer): Observable<CreateResult> {
    return this.http.post<CreateResult>(`${API_BASE_URL}/customers`, customer);
  }
}