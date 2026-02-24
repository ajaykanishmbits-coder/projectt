import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { Product } from './product';
import { Apiservice } from '../../apiservice';

describe('Product', () => {
  let component: Product;
  let fixture: ComponentFixture<Product>;
  const fakeProducts = [{ id: 1, name: 'lipstick', price: '5.00', brand: 'foo' }];

  beforeEach(async () => {
    const apiSpy: any = { getproducts: () => of(fakeProducts) };

    await TestBed.configureTestingModule({
      imports: [Product, RouterTestingModule],
      providers: [{ provide: Apiservice, useValue: apiSpy }]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads products on init', () => {
    expect(component.products).toEqual(fakeProducts);
  });
});
