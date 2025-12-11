import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; 

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DepotFilesUploadComponent } from './components/DepotFilesUpload/depot-files-upload/depot-files-upload.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { StockTrackingUploadComponent } from './components/StockTrackFileUpload/stock-tracking-upload/stock-tracking-upload.component';
import { SaleTrackingComponent } from './components/sale-tracking/sale-tracking.component';

@NgModule({
  declarations: [
    AppComponent,
    DepotFilesUploadComponent,
    NavbarComponent,
    StockTrackingUploadComponent,
    SaleTrackingComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
