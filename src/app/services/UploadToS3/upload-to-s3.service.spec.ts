import { TestBed } from '@angular/core/testing';

import { UploadToS3Service } from './upload-to-s3.service';

describe('UploadToS3Service', () => {
  let service: UploadToS3Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UploadToS3Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
