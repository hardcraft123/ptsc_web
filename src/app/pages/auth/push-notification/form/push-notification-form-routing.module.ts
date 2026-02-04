import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PushNotificationFormComponent } from './push-notification-form.component';


const routes: Routes = [
  {
    path: '',
    component: PushNotificationFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PushNotificationFormRoutingModule { }
