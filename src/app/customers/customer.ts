export interface Customer {
  CustomerID: number;
  CustomerName: string | null;
  ContactName: string | null;
  Address: string | null;
  City: string | null;
  PostalCode: string | null;
  Country: string | null;
}
export type NewCustomer = Omit<Customer, 'CustomerID'>;