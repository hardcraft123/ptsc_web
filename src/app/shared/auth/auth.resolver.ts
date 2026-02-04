import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { AuthService } from './auth.service';
@Injectable({
   providedIn: 'root'
})
export class AuthResolver implements Resolve<any> {
   constructor(private authservice: AuthService) { }

    resolve() {
        return this.authservice.getMastersData();
    }
}
