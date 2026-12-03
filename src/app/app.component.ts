import { Component } from '@angular/core';
import { Router,RouterLink,RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/auth.service';
@Component({selector:'mwo-root',standalone:true,
imports:[RouterLink,RouterOutlet,CommonModule],template:`<header><div class="brand">MWO <span>Maintenance Work Orders</span></div><nav><a routerLink="/">Dashboard</a><a routerLink="/work-orders">Work Orders</a><a routerLink="/login" *ngIf="!auth.token()">Sign in</a><button *ngIf="auth.token()" (click)="logout()">Sign out</button></nav></header><main><router-outlet /></main>`})
export class AppComponent {
 constructor(public auth:AuthService,private router:Router){}
 logout(){this.auth.logout();this.router.navigateByUrl('/login')}
}
