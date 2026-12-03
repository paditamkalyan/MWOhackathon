import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
@Component({standalone:true,selector:'mwo-work-orders',imports:[CommonModule],template:`<div class="page-title"><div><h1>Work orders</h1><p class="muted">Track requests, repairs and reviews</p></div><button (click)="load()">Refresh</button></div><section class="panel"><div class="filters"><input placeholder="Filter by status" (input)="status=$any($event.target).value"><button (click)="load()">Apply</button></div><table><thead><tr><th>Number</th><th>Title</th><th>Priority</th><th>Status</th><th>Plant</th><th>Due date</th></tr></thead><tbody><tr *ngFor="let w of items"><td>{{w.number}}</td><td>{{w.title}}</td><td>{{w.priority}}</td><td><span class="pill">{{w.status}}</span></td><td>{{w.plant}}</td><td>{{w.dueDate | date}}</td></tr></tbody></table><p *ngIf="!items.length" class="muted">No work orders loaded. Sign in and ensure the API is running.</p></section>`,})
export class WorkOrdersComponent implements OnInit {
 items:any[]=[]; status='';
 constructor(private http:HttpClient){}
 ngOnInit(){this.load();}
 load(){this.http.get<any>('https://localhost:7001/api/workorders',{params:this.status?{status:this.status}:{}}).subscribe({next:r=>this.items=r.items,error:()=>this.items=[]});}
}
