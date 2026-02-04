import {
  Component,
  OnInit,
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
import { timeout } from 'rxjs/operators';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginPageComponent implements OnInit {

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
  isQrLoading: boolean = true;

  private qrApiUrl = 'https://admin.paptechsales.com/apis/auth/generate-qr';
  // private qrApiUrl = 'http://127.0.0.1:8000/apis/auth/generate-qr';

  constructor(
    private router: Router,
    private authService: AuthService,
    private spinner: NgxSpinnerService,
    private route: ActivatedRoute,
    private http: HttpClient,
    private sanitizer: DomSanitizer
  ) {}

  // -------------------------
  // On Page Load
  // -------------------------
  ngOnInit(): void {
    this.loadQrCode();
  }

  get lf() {
    return this.loginForm.controls;
  }

  // -------------------------
  // Load QR Code
  // -------------------------
  loadQrCode(): void {

    // ✅ Instant load from cache (if exists)
    const cachedSvg = sessionStorage.getItem('qrSvg');
    if (cachedSvg) {
      this.qrSvg = this.sanitizer.bypassSecurityTrustHtml(cachedSvg);
      this.isQrLoading = false;
      return;
    }

    this.isQrLoading = true;

    this.http.get<any>(this.qrApiUrl)
      .pipe(timeout(5000))
      .subscribe({
        next: (res) => {
          if (res?.success) {
            this.qrToken = res.data.qr_token;
            this.qrExpiresIn = res.data.expires_in;

            sessionStorage.setItem('qrSvg', res.data.qr_code_svg);

            this.qrSvg = this.sanitizer.bypassSecurityTrustHtml(
              res.data.qr_code_svg
            );
          }
          this.isQrLoading = false;
        },
        error: (err) => {
          console.error('QR API Error:', err);
          this.isQrLoading = false;
        }
      });
  }

  // -------------------------
  // Manual QR Refresh (Optional)
  // -------------------------
  refreshQr(): void {
    sessionStorage.removeItem('qrSvg');
    this.loadQrCode();
  }

  // -------------------------
  // Login Submit
  // -------------------------
  onSubmit() {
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
      if (res?.userDetails?.userlevel == 1) {
        this.router.navigate(['/auth/home']);
      } else {
        this.router.navigate(['/auth/upload-stocks']);
      }
    })
    .catch((err) => {
      this.isLoginFailed = true;
      this.spinner.hide();
      console.log('Login error:', err);
    });
  }
}
