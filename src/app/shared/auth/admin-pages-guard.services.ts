import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable()
export class AdminPagesGuard implements CanActivate {

  constructor(private sharedService: AuthService, private router: Router, private authservice: AuthService) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Promise<boolean>  {
    return new Promise((resolve, reject) => {
      let userDetails = this.sharedService.userDetails;
      if (userDetails && userDetails != null) {
        if (userDetails.userlevel != 1) {
          this.router.navigate(['/auth/upload-stocks']);
        }
        resolve(true);
      } else {
        this.authservice.getMastersData().then(res => {
          userDetails = this.sharedService.userDetails;
          if (userDetails && userDetails.userlevel != 1) {
            this.router.navigate(['/auth/upload-stocks']);
          }
          resolve(true); 
        })
      }
    });
  }
}
