import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { MyDateRangePickerModule } from 'mydaterangepicker';

import { HomeRoutingModule } from "./home-routing.module";

import { HomeComponent } from "./home.component";
import { SharedModule } from 'app/shared/shared.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    HomeRoutingModule,
    SharedModule,
    MyDateRangePickerModule
  ],
  exports: [],
  declarations: [
    HomeComponent
  ]
})
export class HomeModule { }
