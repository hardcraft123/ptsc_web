import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { PushNotificationListRoutingModule } from "./push-notification-list-routing.module";

import { PushNotificationListComponent } from "./push-notification-list.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    PushNotificationListRoutingModule
  ],
  exports: [],
  declarations: [
    PushNotificationListComponent
  ],
  providers: [],
})
export class PushNotificationListModule { }
