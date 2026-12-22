import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, maxLength, pattern, required } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { refusalReason } from '../../api';
import { CustomerService } from '../customer-service';

const emptyCustomer = {
  CustomerName: '',
  ContactName: '',
  Address: '',
  City: '',
  PostalCode: '',
  Country: '',
};

@Component({
  selector: 'app-customer-form',
  imports: [FormField, FormRoot],
  templateUrl: './customer-form.html',
})
export class CustomerForm {
  private readonly customerService = inject(CustomerService);
  private readonly customer = signal({ ...emptyCustomer });

  protected readonly savedCustomerId = signal<number | undefined>(undefined);
  protected readonly saveError = signal('');

  protected readonly customerForm = form(
    this.customer,
    (fields) => {
      required(fields.CustomerName, { message: 'Enter the customer name.' });
      pattern(fields.CustomerName, /\S/, { message: 'Enter the customer name.' });
      maxLength(fields.CustomerName, 255, { message: 'Use at most 255 characters.' });
      maxLength(fields.ContactName, 255);
      maxLength(fields.Address, 255);
      maxLength(fields.City, 255);
      maxLength(fields.PostalCode, 255);
      maxLength(fields.Country, 255);
    },
    { submission: { action: () => this.saveCustomer() } },
  );

  private async saveCustomer() {
    this.savedCustomerId.set(undefined);
    this.saveError.set('');

    try {
      const customer = this.customer();
      const { insertId } = await firstValueFrom(
        this.customerService.createCustomer({
          ...customer,
          CustomerName: customer.CustomerName.trim(),
        }),
      );

      this.savedCustomerId.set(insertId);
      this.customerForm().reset({ ...emptyCustomer });
    } catch (error) {
      this.saveError.set(refusalReason(error) ?? 'Check that the REST API is running and try again.');
    }
  }
}