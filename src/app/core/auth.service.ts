import { Injectable,signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
const API='https://localhost:7001/api';
export interface LoginResult { accessToken:string; user:{id:string;userName:string;displayName:string;roles:string[]} }
@Injectable({providedIn:'root'})
export class AuthService {
 private readonly key='mwo_access_token';
 currentUser=signal<LoginResult['user']|null>(null);
 constructor(private http:HttpClient){}
 login(userName:string,password:string){return this.http.post<LoginResult>(`${API}/auth/login`,{userName,password}).pipe(tap(r=>{sessionStorage.setItem(this.key,r.accessToken);this.currentUser.set(r.user)}));}
 token(){return sessionStorage.getItem(this.key);}
 logout(){sessionStorage.removeItem(this.key);this.currentUser.set(null);}
}
