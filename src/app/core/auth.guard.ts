import { inject } from '@angular/core';
import { CanActivateFn,Router } from '@angular/router';
export const AuthGuard:CanActivateFn=()=>{
 const router=inject(Router);
 if(sessionStorage.getItem('mwo_access_token'))return true;
 router.navigateByUrl('/login');return false;
};
