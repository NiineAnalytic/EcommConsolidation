import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockTrackingUploadComponent } from './stock-tracking-upload.component';

describe('StockTrackingUploadComponent', () => {
  let component: StockTrackingUploadComponent;
  let fixture: ComponentFixture<StockTrackingUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StockTrackingUploadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StockTrackingUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
