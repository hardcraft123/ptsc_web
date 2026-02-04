import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: 'list',
    loadChildren: () => import('./list/push-notification-list.module').then(m => m.PushNotificationListModule)
  },
  {
    path: 'form',
    loadChildren: () => import('./form/push-notification-form.module').then(m => m.PushNotificationFormModule)
  },
  {
    path: '', redirectTo: 'list', pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PushNotificationRoutingModule { }
