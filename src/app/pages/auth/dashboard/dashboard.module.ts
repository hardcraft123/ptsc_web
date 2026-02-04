import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { MyDateRangePickerModule } from 'mydaterangepicker';

import { DashboardRoutingModule } from "./dashboard-routing.module";

import { DashboardComponent } from "./dashboard.component";
import { SharedModule } from 'app/shared/shared.module';
import { NgbDateParserFormatter } from '@ng-bootstrap/ng-bootstrap';
import { CustomeNgbDatePickerService } from 'app/shared/date-parser/CustomDateParserFormatter';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    DashboardRoutingModule,
    SharedModule,
    MyDateRangePickerModule
  ],
  exports: [],
  declarations: [
    DashboardComponent
  ],
  providers: [{provide: NgbDateParserFormatter, useClass: CustomeNgbDatePickerService}]
})
export class DashboardModule { }
