import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { Singleview } from './singleview';
import { Apiservice } from '../../apiservice';

describe('Singleview', () => {
  let component: Singleview;
  let fixture: ComponentFixture<Singleview>;

  beforeEach(async () => {
    const apiSpy: any = { getsingleproduct: () => of({ id: 1 }) };

    await TestBed.configureTestingModule({
      imports: [Singleview, RouterTestingModule],
      providers: [
        { provide: Apiservice, useValue: apiSpy },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => '1' } } }
        }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Singleview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
