import { HttpClient, HttpEvent, HttpHeaders, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { FetchHttpHandler } from '@aws-sdk/fetch-http-handler';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class UploadToS3Service {
  private backendUrlForOtherDepot = 'http://3.7.248.67:9090/api/files/upload'; 
  
  private backendUrlForStockTrack = 'http://3.7.248.67:9090/api/files/uploadStockTrackingFiles'; 
  
  private backendUrlForSaleTrack = 'http://3.7.248.67:9090/api/files/sale-tracking'; 
  // private backendUrlForSaleTrack = 'http://localhost:9090/api/files/sale-tracking'; 

  private backendUrlForReportStatus = 'http://3.7.248.67:9090/api/files/getReportStatus';
  // private backendUrlForRunningProcesses = 'http://3.7.248.67:9090/api/files/returnCurrentProcesses';
  // private backendUrlForDeletingProcesses = 'http://3.7.248.67:9090/api/files/deleteAllProcesses';

  constructor(private http: HttpClient) {}

  /**
   * Upload file to Spring Boot backend
   * @param file File object selected from input
   */
  uploadFile(file: File): Observable<HttpEvent<any>> {
    const formData: FormData = new FormData();
    formData.append('file', file, file.name);

    // Create request with progress tracking
    const req = new HttpRequest('POST', this.backendUrlForOtherDepot, formData, {
      reportProgress: true,
      responseType: 'text', // since backend returns String message
    });

    return this.http.request(req);
  }

  uploadStockTrackingFile(file: File): Observable<HttpEvent<any>> {
  const formData: FormData = new FormData();
  formData.append('file', file, file.name);

  // Create request with progress tracking
  const req = new HttpRequest('POST', this.backendUrlForStockTrack, formData, {
    reportProgress: true,
    responseType: 'text', // since backend returns String message
  });

  return this.http.request(req);
}

// uploadSaleTrackingFile(file: File): Observable<HttpEvent<number>> {
//   const formData: FormData = new FormData();
//   formData.append('file', file, file.name);

//   const req = new HttpRequest('POST', this.backendUrlForSaleTrack, formData, {
//     reportProgress: true,
//     responseType: 'text', // since backend returns String message
//   });

//   return this.http.request(req);
// }

uploadSaleTrackingFile(file: File): Observable<number> {
  const formData: FormData = new FormData();
  formData.append('file', file, file.name);

  return this.http.post<number>(this.backendUrlForSaleTrack, formData);
}


//Status of ongoing report
// getReportStatus(pId: number): Observable<string> {
//   const url = `${this.backendUrlForReportStatus}?pId=${pId}`;
//   return this.http.get<string>(url);
// }
getReportStatus(pId: number): Observable<string> {
  const url = `${this.backendUrlForReportStatus}?pId=${pId}`;
  return this.http.get(url, { responseType: 'text' });
}

}
