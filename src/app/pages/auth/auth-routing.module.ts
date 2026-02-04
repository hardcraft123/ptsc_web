import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminPagesGuard } from 'app/shared/auth/admin-pages-guard.services';


const routes: Routes = [
    {
        path: 'home',
        loadChildren: () => import('./home/home.module').then(m => m.HomeModule),
        canActivate: []
    },
    {
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
        canActivate: [AdminPagesGuard]

    },
    {
        path: 'user-master',
        loadChildren: () => import('./user-master/user-master.module').then(m => m.UserMasterModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'customer-master',
        loadChildren: () => import('./customer-master/customer-master.module').then(m => m.CustomerMasterModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'order-master',
        loadChildren: () => import('./order-master/order-master.module').then(m => m.OrderMasterModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'challan-list',
        loadChildren: () => import('./challan-list/challan-list.module').then(m => m.ChallanListModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'stock-master',
        loadChildren: () => import('./stock-master/stock-master.module').then(m => m.StockMasterModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'outstanding',
        loadChildren: () => import('./outstanding/outstanding.module').then(m => m.OutstandingModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'option-master',
        loadChildren: () => import('./option-master/option-master.module').then(m => m.OptionMasterModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'search-history',
        loadChildren: () => import('./search-history/search-history.module').then(m => m.SearchHistoryModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'push-notification',
        loadChildren: () => import('./push-notification/push-notification.module').then(m => m.PushNotificationModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'search-size',
        loadChildren: () => import('./search-size/search-size.module').then(m => m.SearchSizeModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'product-group',
        loadChildren: () => import('./product-group/product-group.module').then(m => m.ProductGroupModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'quality-master',
        loadChildren: () => import('./quality-master/quality-master.module').then(m => m.QualityMasterModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'find-nearestsize',
        loadChildren: () => import('./find-nearestsize/find-nearestsize.module').then(m => m.FindNearestsizeModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'orders',
        loadChildren: () => import('./orders/orders.module').then(m => m.OrdersModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'challans',
        loadChildren: () => import('./challans/challans.module').then(m => m.ChallansModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'outstandings',
        loadChildren: () => import('./outstandings/outstandings.module').then(m => m.OutstandingsModule),
        canActivate: [AdminPagesGuard]
    },
    {
        path: 'search-report',
        loadChildren: () => import('./search-report/search-report.module').then(m => m.SearchReportModule),
        canActivate: [AdminPagesGuard]
    },    
    {
        path: 'upload-stocks',
        loadChildren: () => import('./upload-stocks/upload-stocks.module').then(m => m.UploadStocksModule)
    },

    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class AuthRoutingModule { }
