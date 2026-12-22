import { Routes } from '@angular/router';
import { ProductList } from './products/product-list/product-list';
import { ShipperForm } from './shippers/shipper-form/shipper-form';
import { CategoryList } from './categories/category-list/category-list';
import { CustomerList } from './customers/customer-list/customer-list';
import { CustomerForm } from './customers/customer-form/customer-form';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductList, title: 'Products' },
  { path: 'shippers/new', component: ShipperForm, title: 'New shipper' },
  { path: 'categories', component: CategoryList, title: 'Kategorien' },
  { path: 'customers/new', component: CustomerForm, title: 'New customer' },
  { path: 'customers', component: CustomerList, title: 'Customers' },
];
