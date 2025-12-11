import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaleTrackingComponent } from './sale-tracking.component';

describe('SaleTrackingComponent', () => {
  let component: SaleTrackingComponent;
  let fixture: ComponentFixture<SaleTrackingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SaleTrackingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaleTrackingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
