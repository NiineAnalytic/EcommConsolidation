import { Component } from '@angular/core';
import { UploadToS3Service } from '../../services/UploadToS3/upload-to-s3.service';
import { HttpEventType, HttpResponse } from '@angular/common/http';
import { interval, Subscription, switchMap, takeWhile } from 'rxjs';

@Component({
  selector: 'app-sale-tracking',
  standalone: false,
  templateUrl: './sale-tracking.component.html',
  styleUrl: './sale-tracking.component.css'
})
export class SaleTrackingComponent {
  isSuccessModalOpen = false;
  isErrorModalOpen = false;
  errorMessage: String = '';

  pId !: number;

  // reportStatus!: string;
  reportStatus: string = '';
  statusSubscription!: Subscription;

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
    this.reportStatus = '';
  }

  progress: { [key: string]: number } = {};
  uploadedUrls: { [key: string]: string } = {};

  constructor(private uploadFilesService: UploadToS3Service){}

//   uploadSaleTrackingFile(file?: FileList) {
//   const selectedFile = file?.[0];

//   if (!selectedFile) {
//     console.warn('No file selected.');
//     return;
//   }

//   this.uploadFilesService.uploadSaleTrackingFile(selectedFile).subscribe({
//     next: (event) => {
//       if (event.type === HttpEventType.UploadProgress && event.total) {

//         this.progress[selectedFile.name] = Math.round(
//           (100 * event.loaded) / event.total
//         );
//       } else if (event instanceof HttpResponse && event.status === 200) {

//         this.uploadedUrls[selectedFile.name] = event.body as string;

//         this.showSuccessPopup();
//       }
//     },
//     error: (err) => {
//       console.error('FULL ERROR OBJECT:', err);

//       if (err.status === 400) {
//         if (typeof err.error === 'string') {
//           this.errorMessage = err.error; 
//         } else if (err.error?.message) {
//           this.errorMessage = err.error.message;
//         } else {
//           this.errorMessage = 'Upload failed. Please try again.';
//         }
//       } else {
//         this.errorMessage = 'Upload failed. Please try again.';
//       }

//       this.showErrorPopup();
//     },
//   });
// }

// uploadSaleTrackingFile(file?: FileList) {
//   const selectedFile = file?.[0];

//   if (!selectedFile) {
//     console.warn('No file selected.');
//     return;
//   }

//   this.uploadFilesService.uploadSaleTrackingFile(selectedFile).subscribe({
//     next: (pId: number) => {
//       this.pId = pId;
//       console.log('Process ID received:', this.pId);

//       if (this.pId && this.pId > 0) {
//         this.getStatusOfReport(this.pId);
//       } else {
//         this.errorMessage = 'Failed to retrieve process ID.';
//         this.showErrorPopup();
//       }
//     },
//     error: (err) => {
//       console.error('FULL ERROR OBJECT:', err);

//       if (err.status === 400) {
//         if (typeof err.error === 'string') {
//           this.errorMessage = err.error;
//         } else if (err.error?.message) {
//           this.errorMessage = err.error.message;
//         } else {
//           this.errorMessage = 'Upload failed. Please try again.';
//         }
//       } else {
//         this.errorMessage = 'Upload failed. Please try again.';
//       }

//       this.showErrorPopup();
//     },
//   });
// }


// getStatusOfReport(pId: number): void {
//   if (this.statusSubscription) {
//     this.statusSubscription.unsubscribe();
//   }

//   this.statusSubscription = interval(60)
//     .pipe(
//       switchMap(() => this.uploadFilesService.getReportStatus(pId)),
//       takeWhile((status) => status.toLowerCase() !== 'completed', true) // keep polling until "completed"
//     )
//     .subscribe({
//       next: (response: string) => {
//         this.reportStatus = response;
//         console.log('Latest Report Status:', response);

//         if (response.toLowerCase() === 'completed') {
//           console.log('✅ Report process completed.');
//           this.statusSubscription.unsubscribe();
//         }
//       },
//       error: (err) => {
//         console.error('Error fetching report status:', err);
//         this.statusSubscription.unsubscribe();
//       },
//     });
// }

uploadSaleTrackingFile(file?: FileList) {
  const selectedFile = file?.[0];

  if (!selectedFile) {
    console.warn('No file selected.');
    return;
  }

  this.uploadFilesService.uploadSaleTrackingFile(selectedFile).subscribe({
    next: (pId: number) => {
      this.pId = pId;
      console.log('Process ID received:', this.pId);

      if (this.pId && this.pId > 0) {
        this.getStatusOfReport(this.pId);
      } else {
        this.errorMessage = 'Failed to retrieve process ID.';
        this.showErrorPopup();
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

getStatusOfReport(pId: number): void {
  if (this.statusSubscription) {
    this.statusSubscription.unsubscribe();
  }

  this.statusSubscription = interval(100)
    .pipe(
      switchMap(() => this.uploadFilesService.getReportStatus(pId)),
      takeWhile((status) => {
        const isComplete = status.toLowerCase().includes('successfully') || 
                          status.toLowerCase().includes('completed') ||
                          status.toLowerCase().includes('failed') ||
                          status.toLowerCase().includes('error') ||
                          status.toLowerCase().includes('validation failed');
        return !isComplete;
      }, true)
    )
    .subscribe({
      next: (response: string) => {
        this.reportStatus = response;
        console.log('📊 Latest Report Status:', response);

        // Check if process completed successfully
        if (response.toLowerCase().includes('successfully') || 
            response.toLowerCase().includes('completed')) {
          console.log('✅ Report process completed successfully');
          this.statusSubscription.unsubscribe();
          this.showSuccessPopup();
        }
        // Check if process failed
        else if (response.toLowerCase().includes('failed') ||
                 response.toLowerCase().includes('error') ||
                 response.toLowerCase().includes('validation failed')) {
          console.log('❌ Report process failed');
          this.errorMessage = response;
          this.statusSubscription.unsubscribe();
          this.showErrorPopup();
        }
      },
      error: (err) => {
        console.error('❌ Error fetching report status:', err);
        this.errorMessage = 'Error fetching status from server';
        this.statusSubscription.unsubscribe();
        this.showErrorPopup();
      },
    });
}

ngOnDestroy(): void {
  // Clean up subscription when component is destroyed
  if (this.statusSubscription) {
    this.statusSubscription.unsubscribe();
  }
}


// Example placeholder methods
  private showSuccessPopup() {
    this.openSuccessModal();
  }

  private showErrorPopup() {
    this.openErrorModal();
  }
}
