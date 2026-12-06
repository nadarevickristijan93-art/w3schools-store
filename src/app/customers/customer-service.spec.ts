import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { Customer } from './customer';
import { CustomerService } from './customer-service';

const customer: Customer = {
  CustomerID: 1,
  CustomerName: 'Example Store',
  ContactName: 'Alex Example',
  Address: 'Example Street 12',
  City: 'Bern',
  PostalCode: '3000',
  Country: 'Switzerland',
};

describe('CustomerService', () => {
  it('loads all customers from GET /api/customers', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const service = TestBed.inject(CustomerService);
    const api = TestBed.inject(HttpTestingController);

    const customers = firstValueFrom(service.getCustomers());
    const request = api.expectOne('/api/customers');
    expect(request.request.method).toBe('GET');
    request.flush([customer]);

    expect(await customers).toEqual([customer]);
    api.verify();
  });
});
