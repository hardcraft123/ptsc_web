import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy
} from '@angular/core';

import {
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { Router, ActivatedRoute } from "@angular/router";
import { AuthService } from 'app/shared/auth/auth.service';
import { NgxSpinnerService } from "ngx-spinner";
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { interval, Subscription } from 'rxjs';
import { switchMap, timeout } from 'rxjs/operators';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginPageComponent implements OnInit, OnDestroy {

  // -------------------------
  // Login UI
  // -------------------------
  loginType: string = 'client';
  loginFormSubmitted = false;
  isLoginFailed = false;
  logoUrl = 'assets/img/icon.png';

  loginForm = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
    rememberMe: new FormControl(true)
  });

  // -------------------------
  // QR Login
  // -------------------------
  qrSvg!: SafeHtml;
  qrToken!: string;
  qrExpiresIn!: number;
  isQrLoading = true;

  private qrApiUrl = 'https://admin.paptechsales.com/apis/auth/generate-qr';
  private checkQrStatusUrl = 'https://admin.paptechsales.com/apis/auth/check-qr-status';

  private qrStatusSub?: Subscription;

  constructor(
    private router: Router,
    private authService: AuthService,
    private spinner: NgxSpinnerService,
    private route: ActivatedRoute,
    private http: HttpClient,
    private sanitizer: DomSanitizer
  ) {}

  // -------------------------
  // LIFECYCLE
  // -------------------------
  ngOnInit(): void {
    console.log('%c[INIT] LoginPageComponent loaded', 'color: green');
    this.loadQrCode();
  }

  ngOnDestroy(): void {
    console.log('%c[DESTROY] Component destroyed, stopping polling', 'color: red');
    this.stopQrStatusCheck();
  }

  // -------------------------
  // LOAD QR
  // -------------------------
  loadQrCode(): void {
    console.log('%c[QR] loadQrCode called', 'color: blue');

    const cachedSvg = sessionStorage.getItem('qrSvg');
    const cachedToken = sessionStorage.getItem('qrToken');

    if (cachedSvg && cachedToken) {
      console.log('%c[QR] Loaded from sessionStorage', 'color: orange');

      this.qrSvg = this.sanitizer.bypassSecurityTrustHtml(cachedSvg);
      this.qrToken = cachedToken;
      this.isQrLoading = false;

      this.startQrStatusCheck(); // ✅ IMPORTANT
      return;
    }

    this.isQrLoading = true;

    this.http.get<any>(this.qrApiUrl)
      .pipe(timeout(10000))
      .subscribe({
        next: (res) => {
          console.log('%c[QR API] Response:', 'color: green', res);

          if (res?.success) {
            this.qrToken = res.data.qr_token;
            this.qrExpiresIn = res.data.expires_in;

            sessionStorage.setItem('qrSvg', res.data.qr_code_svg);
            sessionStorage.setItem('qrToken', this.qrToken);

            this.qrSvg = this.sanitizer.bypassSecurityTrustHtml(
              res.data.qr_code_svg
            );

            this.startQrStatusCheck(); // ✅ START POLLING
          }

          this.isQrLoading = false;
        },
        error: (err) => {
          console.error('[QR API] Error:', err);
          this.isQrLoading = false;
        }
      });
  }

  // -------------------------
  // QR STATUS POLLING
  // -------------------------
  startQrStatusCheck(): void {
    console.log('%c[POLLING] startQrStatusCheck()', 'color: purple');

    // Safety: avoid multiple intervals
    this.stopQrStatusCheck();

    this.qrStatusSub = interval(1000)
      .pipe(
        switchMap((count) => {
          console.log(
            `%c[POLLING] Request #${count + 1} | Token: ${this.qrToken}`,
            'color: gray'
          );

          return this.http.post<any>(this.checkQrStatusUrl, {
            qr_token: this.qrToken,
            user_id: 24
          });
        })
      )
      .subscribe({
        next: (res) => {
          console.log('%c[POLLING] Response:', 'color: teal', res);

          if (res?.success && res?.scanned) {
            console.log('%c[POLLING] QR scanned successfully!', 'color: green');

            this.stopQrStatusCheck();
            this.handleQrLoginSuccess(res);
          }
        },
        error: (err) => {
          console.error('%c[POLLING] API Error:', 'color: red', err);
        }
      });
  }

  stopQrStatusCheck(): void {
    if (this.qrStatusSub) {
      console.log('%c[POLLING] Stopped', 'color: brown');
      this.qrStatusSub.unsubscribe();
      this.qrStatusSub = undefined;
    }
  }

  // -------------------------
  // QR LOGIN SUCCESS
  // -------------------------
  handleQrLoginSuccess(res: any): void {
    console.log('%c[LOGIN] QR Login Success', 'color: green', res);

    if (res?.token) {
      localStorage.setItem('auth_token', res.token);
    }

    this.router.navigate(['/auth/home']);
  }

  // -------------------------
  // MANUAL REFRESH
  // -------------------------
  refreshQr(): void {
    console.log('%c[QR] Manual refresh triggered', 'color: orange');

    sessionStorage.removeItem('qrSvg');
    sessionStorage.removeItem('qrToken');

    this.stopQrStatusCheck();
    this.loadQrCode();
  }

  // -------------------------
  // NORMAL LOGIN
  // -------------------------
  onSubmit(): void {
    this.loginFormSubmitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    this.spinner.show(undefined, {
      type: 'ball-triangle-path',
      size: 'medium',
      bdColor: 'rgba(0, 0, 0, 0.8)',
      color: '#fff',
      fullScreen: true
    });

    this.authService.signinUser(
      this.loginForm.value.username!,
      this.loginForm.value.password!
    )
    .then((res: any) => {
      this.spinner.hide();

      if (res?.userDetails?.userlevel === 1) {
        this.router.navigate(['/auth/home']);
      } else {
        this.router.navigate(['/auth/upload-stocks']);
      }
    })
    .catch((err) => {
      console.error('[LOGIN] Error:', err);
      this.isLoginFailed = true;
      this.spinner.hide();
    });
  }
}
