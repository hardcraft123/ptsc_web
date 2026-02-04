import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { PushNotificationFormRoutingModule } from "./push-notification-form-routing.module";

import { PushNotificationFormComponent } from "./push-notification-form.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PushNotificationFormRoutingModule
  ],
  exports: [],
  declarations: [
    PushNotificationFormComponent
  ],
  providers: [],
})
export class PushNotificationFormModule { }
