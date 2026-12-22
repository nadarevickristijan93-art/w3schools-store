import { Routes } from '@angular/router';
import { ProductList } from './products/product-list/product-list';
import { ShipperForm } from './shippers/shipper-form/shipper-form';
import { CategoryList } from './categories/category-list/category-list';
import { CustomerList } from './customers/customer-list/customer-list';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductList, title: 'Products' },
  { path: 'shippers/new', component: ShipperForm, title: 'New shipper' },
  { path: 'categories', component: CategoryList, title: 'Kategorien' },
];
  { path: 'customers', component: CustomerList, title: 'Customers' },
];
