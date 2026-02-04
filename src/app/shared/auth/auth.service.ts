import { Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { AngularFireAuth } from "@angular/fire/auth";
import { JwtHelperService } from '@auth0/angular-jwt';
import firebase from 'firebase/app'
import { Observable } from 'rxjs';
import { SharedService } from '../services/shared.service';
import { ApiService } from '../services/api.service';

@Injectable()
export class AuthService {
  private user: Observable<firebase.User>;
  userDetails: any = null;
  qrDetails: any = null;
  jwtHelper: JwtHelperService = new JwtHelperService();

  constructor(public _firebaseAuth: AngularFireAuth, public router: Router, private sharedService: SharedService, private apiService: ApiService) {
    this.user = _firebaseAuth.authState;
    this.user.subscribe(
      (user) => {
        if (user) {
          // this.userDetails = user;
        }
        else {
          // this.userDetails = null;
        }
      }
    );

  }

  signupUser(email: string, password: string) {
    //your code for signing up the new user
  }

  signinUser(email: string, password: string) {
    //your code for checking credentials and getting tokens for for signing in user
    // return this._firebaseAuth.signInWithEmailAndPassword(email, password)

    //uncomment above firebase auth code and remove this temp code
    return new Promise((resolve, reject) => {
      this.apiService.post("auth/login", {email_id: email, password})
      .then((res: any) => {
        if(res.status == "success") {
          this.updateToken(res.data);
          resolve(res.data);
        } else {
          reject(res.message);
        }
      })
      .catch((error) => {
        reject('Opps !! Something went wrong !!');
      });
    });

  }

  updateToken(data) {
    const decode_user = this.jwtHelper.decodeToken(data.token);
    this.sharedService.setCurrentUser(data);
    localStorage.setItem('x-auth-token', data.token);
    return decode_user;
  }

  logout() {
    this._firebaseAuth.signOut();
    this.router.navigate(['YOUR_LOGOUT_URL']);
  }

  isAuthenticated() {
    return false;
  }

	getMastersData() {
    return new Promise((resolve, reject) => {
      this.apiService.get('user-details').then(data => {
        const result: any = data;
        if (result.status === 'success') {
          this.userDetails = result.data;
          console.log(this.userDetails);
        }
        resolve(this.userDetails);
      }, err=> {
        this.sharedService.setCurrentUser(false);
        localStorage.removeItem('x-auth-token');
        this.router.navigate(['/un-auth']);
        reject(null);
      });
    });
	}


  getQRCode() {
    return new Promise((resolve, reject) => {
      this.apiService.get('generate-qr').then(data => {
        const result: any = data;
        if (result.status === 'success') {
          this.qrDetails = result.data;
          console.log(this.qrDetails);
        }
        resolve(this.qrDetails);
      }, err=> {
        this.sharedService.setCurrentUser(false);
        localStorage.removeItem('x-auth-token');
        this.router.navigate(['/un-auth']);
        reject(null);
      });
    });
  }
}
