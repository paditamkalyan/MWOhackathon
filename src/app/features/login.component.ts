import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
@Component({standalone:true,imports:[FormsModule,CommonModule],template:`<section class="login panel"><h1>MWO sign in</h1><p class="muted">Use your assigned MWO account</p><form (ngSubmit)="submit()"><label>Username</label><input name="username" [(ngModel)]="username" required><label>Password</label><input name="password" type="password" [(ngModel)]="password" required><button type="submit" [disabled]="busy">Sign in</button><p class="error" *ngIf="error">{{error}}</p></form><small>Demo users: requester, technician, supervisor · Password: ChangeMe!2026</small></section>`,styles:[`.login{max-width:420px;margin:50px auto}.login form{display:grid;gap:10px}.login input{width:100%}.error{color:#b91c1c}`]})
export class LoginComponent {
 username='requester';password='ChangeMe!2026';error='';busy=false;
 constructor(private auth:AuthService,private router:Router){}
 submit(){this.busy=true;this.error='';this.auth.login(this.username,this.password).subscribe({next:()=>{this.busy=false;this.router.navigateByUrl('/')},error:e=>{this.busy=false;this.error=e.error?.message??'Unable to sign in. Check API URL and credentials.'}})}
}
