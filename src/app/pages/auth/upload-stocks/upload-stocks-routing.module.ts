import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { UploadStocksComponent } from './upload-stocks.component';


const routes: Routes = [
  {
    path: '',
    component: UploadStocksComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UploadStocksRoutingModule { }
