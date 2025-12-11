import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepotFilesUploadComponent } from './depot-files-upload.component';

describe('DepotFilesUploadComponent', () => {
  let component: DepotFilesUploadComponent;
  let fixture: ComponentFixture<DepotFilesUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DepotFilesUploadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepotFilesUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
