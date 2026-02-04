import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-search-report',
  templateUrl: './search-report.component.html',
  styleUrls: ['./search-report.component.scss']
})

export class SearchReportComponent {

  userForm: FormGroup;
  data: any;
  userLevels = [];
  formTouched: boolean = false;
  isProcessing: boolean = false;

  constructor(private apiService: ApiService, private fb: FormBuilder, private notifyService: NotifyService) {

    this.userForm = fb.group({
      "from": ["", Validators.required],
      "to": ["", Validators.required],
      "wise": ["Customer", Validators.required]
    })
  }

  addOrUpdate(userForm) {
    this.formTouched = true;
    if (userForm.invalid) {
      return false;
    }
    this.isProcessing = true;
    this.apiService.downloadFile("search-report", userForm.value)
      .then((res: any) => {
        this.isProcessing = false;
        const data: Blob = new Blob([res], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
        });
        FileSaver.saveAs(data, userForm.value.from + '_to_' +userForm.value.to+'_'+userForm.value.wise+'.xlsx');
      })
      .catch(error => {
        this.isProcessing = false;
      })
  }

}
