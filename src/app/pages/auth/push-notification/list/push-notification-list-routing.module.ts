import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PushNotificationListComponent } from './push-notification-list.component';


const routes: Routes = [
  {
    path: '',
    component: PushNotificationListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PushNotificationListRoutingModule { }
