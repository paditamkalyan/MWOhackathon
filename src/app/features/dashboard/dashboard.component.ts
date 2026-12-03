import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
@Component({standalone:true,selector:'mwo-dashboard',template:`<h1>Maintenance dashboard</h1><p class="muted">Operational overview of maintenance work orders</p><section class="cards"><article><small>Overdue work orders</small><strong>{{summary?.overdue ?? '—'}}</strong></article><article><small>Statuses tracked</small><strong>{{summary?.statuses?.length ?? '—'}}</strong></article><article><small>Priority levels</small><strong>{{summary?.priorities?.length ?? '—'}}</strong></article></section><section class="panel"><h2>Work order status</h2><div *ngFor="let s of summary?.statuses" class="metric"><span>{{s.status}}</span><b>{{s.count}}</b></div></section>`,imports:[CommonModule]})
export class DashboardComponent implements OnInit {
 summary:any;
 constructor(private http:HttpClient){}
 ngOnInit(){this.http.get<any>('https://localhost:7001/api/dashboard/summary').subscribe({next:x=>this.summary=x,error:()=>this.summary=null});}
}
