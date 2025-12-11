import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DepotFilesUploadComponent } from './components/DepotFilesUpload/depot-files-upload/depot-files-upload.component';
import { StockTrackingUploadComponent } from './components/StockTrackFileUpload/stock-tracking-upload/stock-tracking-upload.component';
import { SaleTrackingComponent } from './components/sale-tracking/sale-tracking.component';

const routes: Routes = [
  { path: 'depot-files', component: DepotFilesUploadComponent },
  { path: 'stock-tracking-files', component: StockTrackingUploadComponent },
  { path: 'sale-tracking', component: SaleTrackingComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
