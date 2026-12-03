import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { WorkOrdersComponent } from './features/work-orders/work-orders.component';
import { LoginComponent } from './features/login.component';
import { AuthGuard } from './core/auth.guard';
export const routes:Routes=[
 {path:'login',component:LoginComponent},
 {path:'',component:DashboardComponent,canActivate:[AuthGuard]},
 {path:'work-orders',component:WorkOrdersComponent,canActivate:[AuthGuard]},
 {path:'**',redirectTo:''}
];
