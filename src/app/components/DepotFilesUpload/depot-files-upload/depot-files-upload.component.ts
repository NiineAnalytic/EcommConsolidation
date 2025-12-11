import { Component } from '@angular/core';
import { UploadToS3Service } from '../../../services/UploadToS3/upload-to-s3.service';
import { HttpEventType, HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-depot-files-upload',
  standalone: false,
  templateUrl: './depot-files-upload.component.html',
  styleUrl: './depot-files-upload.component.css',
})
export class DepotFilesUploadComponent {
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

  constructor(private uploadFilesService: UploadToS3Service) {}

  uploadFiles(
    file1?: FileList,
    file2?: FileList,
    file3?: FileList,
    file4?: FileList
  ) {
    const allFiles = [file1?.[0], file2?.[0], file3?.[0], file4?.[0]].filter(
      (f) => !!f
    ) as File[];

    if (allFiles.length === 0) {
      console.warn('No files selected.');
      return;
    }

    allFiles.forEach((file) => {
      this.uploadFilesService.uploadFile(file).subscribe({
        next: (event) => {
          if (event.type === HttpEventType.UploadProgress && event.total) {
            this.progress[file.name] = Math.round(
              (100 * event.loaded) / event.total
            );
          } else if (event instanceof HttpResponse && event.status === 200) {
            this.uploadedUrls[file.name] = event.body as string;


            //Call your popup/modal here
            this.showSuccessPopup();
          }
        },
        error: (err) => {
          console.error('FULL ERROR OBJECT:', err);

          if (err.status === 400) {
            if (typeof err.error === 'string') {
              // case: backend returned plain text
              this.errorMessage = err.error;
            } else if (err.error?.message) {
              // case: backend returned JSON { message: "..." }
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
