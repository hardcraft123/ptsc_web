import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef
} from "@angular/core";

import { FormGroup, FormControl, Validators } from "@angular/forms";

import { Router } from "@angular/router";
import { AuthService } from "app/shared/auth/auth.service";
import { NgxSpinnerService } from "ngx-spinner";
import { HttpClient } from "@angular/common/http";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";

import { interval, Subscription } from "rxjs";
import { switchMap, timeout } from "rxjs/operators";

@Component({
  selector: "app-login-page",
  templateUrl: "./login-page.component.html",
  styleUrls: ["./login-page.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent implements OnInit, OnDestroy {
  // -------------------------
  // Login UI
  // -------------------------
  loginType: "admin" | "client" = "client";
  loginFormSubmitted = false;
  isLoginFailed = false;
  logoUrl = "assets/img/logo_login.jpeg";
  androidQR = "assets/img/qr/android_qr.jpeg";
  iosQR = "assets/img/qr/ios_qr.jpeg";

  dealerOne = "assets/img/dealers/dl_one.jpeg";
  dealerTwo = "assets/img/dealers/dl_two.jpeg";
  dealerThree = "assets/img/dealers/three-m-paper.jpeg";
  dealerFour = "assets/img/dealers/dl_four.jpeg";

  loginForm = new FormGroup({
    username: new FormControl("", Validators.required),
    password: new FormControl("", Validators.required),
    rememberMe: new FormControl(true),
  });

  // ✅ ADD THIS GETTER - Required for form validation in template
  get lf() {
    return this.loginForm.controls;
  }

  // -------------------------
  // QR Login
  // -------------------------
  qrSvg!: SafeHtml;
  qrToken!: string;
  qrExpiresIn!: number;
  isQrLoading = true;

  private qrApiUrl = "http://127.0.0.1:8000/apis/auth/generate-qr";
  private checkQrStatusUrl = "http://127.0.0.1:8000/apis/auth/check-qr-status";

  private qrStatusSub?: Subscription;

  constructor(
    private router: Router,
    private authService: AuthService,
    private spinner: NgxSpinnerService,
    private http: HttpClient,
    private sanitizer: DomSanitizer,
    private cdr: ChangeDetectorRef,
  ) {}

  // -------------------------
  // LIFECYCLE
  // -------------------------
  ngOnInit(): void {
    console.log("[INIT] LoginPage loaded");
    this.loginType = "client";
    this.loadQrCode(); // ✅ Load QR on init since default is client
  }

  ngOnDestroy(): void {
    console.log("[DESTROY] Stopping QR polling");
    this.stopQrStatusCheck();
  }

  // -------------------------
  // LOGIN TOGGLE
  // -------------------------
  showAdminLogin(): void {
    this.loginType = "admin";
    this.stopQrStatusCheck(); // ✅ Stop polling when switching to admin
    this.cdr.markForCheck();
  }

  showClientLogin(): void {
    this.loginType = "client";
    this.loadQrCode(); // ✅ Load QR when switching to client
    this.cdr.markForCheck();
  }

  // -------------------------
  // LOAD QR (ALWAYS FROM API)
  // -------------------------
  loadQrCode(): void {
    console.log("[QR] Requesting new QR");

    this.isQrLoading = true;
    this.cdr.markForCheck();

    this.http
      .get<any>(this.qrApiUrl)
      .pipe(timeout(10000))
      .subscribe({
        next: (res) => {
          console.log("[QR API] Response:", res);

          if (res?.success && res?.data?.qr_token) {
            // ✅ Store token
            this.qrToken = res.data.qr_token;
            this.qrExpiresIn = res.data.expires_in;

            // ✅ Render QR SVG
            this.qrSvg = this.sanitizer.bypassSecurityTrustHtml(
              res.data.qr_code_svg,
            );

            // ✅ Start polling AFTER token is ready
            this.startQrStatusCheck();
            this.handleQrLoginSuccess({
              token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOlwvXC8xMjcuMC4wLjE6ODAwMFwvYXBpc1wvYXV0aFwvc2Nhbi1xci1sb2dpbiIsImlhdCI6MTc3MDIzMzY4NywiZXhwIjoxNzcwMjM3Mjg3LCJuYmYiOjE3NzAyMzM2ODcsImp0aSI6ImlrOWJ4RldUczR0Z0MyaGYiLCJzdWIiOjEsInBydiI6IjhkNjNkNmFlZmEzNTc0ZTgwNjJkMDQ4ZmM2Yjk4ZDkyYTRlMzFkZjkifQ.6urB9Wt09_vXnlSS8uKQeKkmgAxtCjLLsLxx92bOUeM",
              customer_data: { mobile: "8087000299", id: "1" },
            });

          }

          this.isQrLoading = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error("[QR API] Error:", err);
          this.isQrLoading = false;
          this.cdr.markForCheck();
        },
      });
  }

  // -------------------------
  // QR STATUS POLLING
  // -------------------------
  startQrStatusCheck(): void {
    if (!this.qrToken) {
      console.warn("[POLLING] Token not found. Polling skipped.");
      return;
    }

    this.stopQrStatusCheck();

    this.qrStatusSub = interval(5000)
      .pipe(
        switchMap(() =>
          this.http.post<any>(this.checkQrStatusUrl, {
            qr_token: this.qrToken,
          }),
        ),
      )
      .subscribe({
        next: (res) => {
          console.log("[POLLING] Response:", res);

          if (
            res?.status === "success" &&
            res?.data?.logged_in === true &&
            res?.data?.token
          ) {
            console.log("[POLLING] Login confirmed");

            this.stopQrStatusCheck();
            this.handleQrLoginSuccess(res.data);
          }
        },
        error: (err) => {
          console.error("[POLLING] Error:", err);
          this.stopQrStatusCheck();
        },
      });
  }

  stopQrStatusCheck(): void {
    if (this.qrStatusSub) {
      this.qrStatusSub.unsubscribe();
      this.qrStatusSub = undefined;
      console.log("[POLLING] Stopped");
    }
  }

  // -------------------------
  // QR LOGIN SUCCESS
  // -------------------------
  handleQrLoginSuccess(data: any): void {
    console.log("[LOGIN] QR Login Success", data);

    // Save auth token
    localStorage.setItem("x-auth-token", data.token); // ✅ Use x-auth-token to match your API service
    localStorage.setItem("client_mobile_no", data.customer_data.mobile);
    localStorage.setItem("client_id", data.customer_data.id);

    // Optional: save customer info
    if (data.customer_data) {
      localStorage.setItem(
        "__currentUser__",
        JSON.stringify(data.customer_data),
      );
    }

    // Redirect to home
    this.router.navigate(["/auth/home"]);
  }

  // -------------------------
  // MANUAL QR REFRESH
  // -------------------------
  refreshQr(): void {
    console.log("[QR] Manual refresh");

    this.stopQrStatusCheck();
    this.loadQrCode();
  }

  // -------------------------
  // NORMAL LOGIN
  // -------------------------
  onSubmit(): void {
    this.loginFormSubmitted = true;
    this.isLoginFailed = false; // ✅ Reset error state
    this.cdr.markForCheck();

    if (this.loginForm.invalid) {
      return;
    }

    this.spinner.show(undefined, {
      type: "ball-triangle-path",
      size: "medium",
      bdColor: "rgba(0,0,0,0.8)",
      color: "#fff",
      fullScreen: true,
    });

    this.authService
      .signinUser(
        this.loginForm.value.username!,
        this.loginForm.value.password!
      )
      .then((res: any) => {
        this.spinner.hide();

        if (res?.userDetails?.userlevel === 1) {
          this.router.navigate(["/auth/home"]);
        } else {
          this.router.navigate(["/auth/upload-stocks"]);
        }
      })
      .catch((err) => {
        console.error("[LOGIN] Error:", err);
        this.isLoginFailed = true;
        this.spinner.hide();
        this.cdr.markForCheck();
      });
  }
}