import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { SharedService } from '../services/shared.service';

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(private sharedService: SharedService, private router: Router) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    let isAuth = this.sharedService.isLoggedIn();
    if (!isAuth) {
      this.router.navigate(['un-auth']);
    }
    else {
      return true;
    }
  }
}
