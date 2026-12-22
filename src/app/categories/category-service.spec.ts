import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { CategoryService } from './category-service';

describe('CategoryService', () => {
  it('loads categories from GET /api/categories', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    const service = TestBed.inject(CategoryService);
    const http = TestBed.inject(HttpTestingController);
    const category = {
      CategoryID: 1,
      CategoryName: 'Beverages',
      Description: 'Soft drinks and teas',
    };

    const result = firstValueFrom(service.getCategories());
    http.expectOne({ method: 'GET', url: '/api/categories' }).flush([category]);

    expect(await result).toEqual([category]);
    http.verify();
  });
});