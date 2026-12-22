import { TestBed } from '@angular/core/testing';
import { NEVER, Observable, of, throwError } from 'rxjs';
import { Customer } from '../customer';
import { CustomerService } from '../customer-service';
import { CustomerList } from './customer-list';

const customer: Customer = {
  CustomerID: 1,
  CustomerName: 'Example Store',
  ContactName: 'Alex Example',
  Address: 'Example Street 12',
  City: 'Bern',
  PostalCode: '3000',
  Country: 'Switzerland',
};

const apiNotReachable = throwError(() => new Error('API not reachable'));

function showCustomerList(getCustomers: () => Observable<Customer[]>) {
  TestBed.configureTestingModule({
    imports: [CustomerList],
    providers: [{ provide: CustomerService, useValue: { getCustomers } }],
  });
  const fixture = TestBed.createComponent(CustomerList);
  fixture.detectChanges();
  return fixture;
}

describe('CustomerList', () => {
  it('shows a loading status until the API answers', () => {
    const page: HTMLElement = showCustomerList(() => NEVER).nativeElement;

    expect(page.querySelector('h1')?.textContent).toContain('Customers');
    expect(page.querySelector('[role="status"]')?.textContent).toContain('Loading customers');
  });

  it('shows the customer name, contact and address data', async () => {
    const fixture = showCustomerList(() => of([customer]));
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const cards = page.querySelectorAll('li');

    expect(cards).toHaveLength(1);
    expect(cards[0].querySelector('h2')?.textContent).toContain('Example Store');
    expect(cards[0].textContent).toContain('Alex Example');
    expect(cards[0].textContent).toContain('Example Street 12');
    expect(cards[0].textContent).toContain('Bern');
    expect(cards[0].textContent).toContain('3000');
    expect(cards[0].textContent).toContain('Switzerland');
  });

  it('shows a readable fallback when a field is empty', async () => {
    const fixture = showCustomerList(() => of([{ ...customer, ContactName: null }]));
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('dd')?.textContent).toContain('Not specified');
  });

  it('shows an empty message when there are no customers', async () => {
    const fixture = showCustomerList(() => of([]));
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('[role="status"]')?.textContent).toContain('no customers');
  });

  it('shows an accessible error message when the API cannot be reached', async () => {
    const fixture = showCustomerList(() => apiNotReachable);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('[role="alert"]')?.textContent).toContain('REST API');
    expect(page.querySelector('button')?.textContent).toContain('Try again');
  });

  it('loads the customers again when Try again is pressed', async () => {
    let apiAnswer: Observable<Customer[]> = apiNotReachable;
    const fixture = showCustomerList(() => apiAnswer);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    apiAnswer = of([customer]);
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('[role="alert"]')).toBeNull();
    expect(page.querySelectorAll('li')).toHaveLength(1);
  });
});
