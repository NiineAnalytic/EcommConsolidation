import { Component } from '@angular/core';
import { UploadToS3Service } from '../../../services/UploadToS3/upload-to-s3.service';
import { HttpEventType, HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-stock-tracking-upload',
  standalone: false,
  templateUrl: './stock-tracking-upload.component.html',
  styleUrl: './stock-tracking-upload.component.css'
})
export class StockTrackingUploadComponent {
  isSuccessModalOpen = false;
  isErrorModalOpen = false;
  errorMessage: String = '';

  errorMsg: String = '';

  openSuccessModal() {
    this.isSuccessModalOpen = true;
  }

  openErrorModal() {
    this.isErrorModalOpen = true;
  }

  closeModal() {
    this.isSuccessModalOpen = false;
    this.isErrorModalOpen = false;
  }

  progress: { [key: string]: number } = {};
  uploadedUrls: { [key: string]: string } = {};

  constructor(private uploadFilesService: UploadToS3Service){}

  uploadStockTrackingFile(file?: FileList) {
  const selectedFile = file?.[0];

  if (!selectedFile) {
    console.warn('No file selected.');
    return;
  }

  this.uploadFilesService.uploadStockTrackingFile(selectedFile).subscribe({
    next: (event) => {
      if (event.type === HttpEventType.UploadProgress && event.total) {
        // Track upload progress
        this.progress[selectedFile.name] = Math.round(
          (100 * event.loaded) / event.total
        );
      } else if (event instanceof HttpResponse && event.status === 200) {
        // Save uploaded file URL or response
        this.uploadedUrls[selectedFile.name] = event.body as string;

        this.showSuccessPopup();
      }
    },
    error: (err) => {
      console.error('FULL ERROR OBJECT:', err);

      if (err.status === 400) {
        if (typeof err.error === 'string') {
          this.errorMessage = err.error; 
        } else if (err.error?.message) {
          this.errorMessage = err.error.message;
        } else {
          this.errorMessage = 'Upload failed. Please try again.';
        }
      } else {
        this.errorMessage = 'Upload failed. Please try again.';
      }

      this.showErrorPopup();
    },
  });
}


// Example placeholder methods
  private showSuccessPopup() {
    this.openSuccessModal();
  }

  private showErrorPopup() {
    this.openErrorModal();
  }

}
