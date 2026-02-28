import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarItem } from './agregar-item';

describe('AgregarItem', () => {
  let component: AgregarItem;
  let fixture: ComponentFixture<AgregarItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgregarItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgregarItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
