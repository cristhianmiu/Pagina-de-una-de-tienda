import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PRODUCTO } from './producto';

describe('PRODUCTO', () => {
  let component: PRODUCTO;
  let fixture: ComponentFixture<PRODUCTO>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PRODUCTO]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PRODUCTO);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
