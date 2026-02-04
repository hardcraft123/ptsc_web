import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxSpinnerModule } from 'ngx-spinner';

import { UnAuthRoutingModule } from "./un-auth-routing.module";

import { ErrorPageComponent } from "./error/error-page.component";
import { LoginPageComponent } from "./login/login-page.component";
// import { NgxQRCodeModule } from 'ngx-qrcode2';


@NgModule({
    imports: [
        CommonModule,
        UnAuthRoutingModule,
        FormsModule ,
        ReactiveFormsModule,
        NgbModule,
        NgxSpinnerModule,
        // NgxQRCodeModule
    ],
    declarations: [
        ErrorPageComponent,
        LoginPageComponent
    ]
})
export class UnAuthModule { }
