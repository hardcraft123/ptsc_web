import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

@Component({
  selector: 'app-push-notification-form',
  templateUrl: './push-notification-form.component.html',
  styleUrls: ['./push-notification-form.component.scss']
})

export class PushNotificationFormComponent {

  userForm: FormGroup;
  formTouched: boolean = false;
  isProcessing: boolean = false;
  errors: any;

  constructor(private apiService: ApiService, private fb: FormBuilder, private notifyService: NotifyService, private location: Location) {
    this.userForm = fb.group({
      "type": ["1"],
      "hours": ["", Validators.required],
      "utilisation": ["", Validators.required],
      "message": [""]
    })
    this.resetErrorMessages();
  }

  resetErrorMessages() {
    this.errors = {
      "hours": [""],
      "utilisation": [""],
      "message": [""]
    }
  }

  cancel() {
    this.location.back();
  }

  addOrUpdate(userForm) {
    this.formTouched = true;
    let api = 'push-notification-size';
    if(userForm.value.type == 1) {
      this.userForm.get('hours').setValidators([Validators.required]);
      this.userForm.get('utilisation').setValidators([Validators.required]);
      this.userForm.get('message').clearValidators();
    } else {
      api = 'push-notification-message';
      this.userForm.get('message').setValidators([Validators.required]);
      this.userForm.get('hours').clearValidators();
      this.userForm.get('utilisation').clearValidators();
    }
    this.userForm.get('message').updateValueAndValidity();
    this.userForm.get('hours').updateValueAndValidity();
    this.userForm.get('utilisation').updateValueAndValidity();

    if (userForm.invalid) {
      return false;
    }
    this.resetErrorMessages();
    this.isProcessing = true;
    this.apiService.post(api, userForm.value)
      .then(data => {
        this.isProcessing = false;
        this.notifyService.show({ title: 'Success', message: 'Customer added successfully' });
        this.cancel();
      })
      .catch(error => {
        this.isProcessing = false;
        if (typeof error.errors !== 'undefined')
          this.errors = error.errors;
      })
  }


}

