import { Component } from '@angular/core';
import { AuthService } from 'app/shared/auth/auth.service';
import { URLS } from 'app/shared/constants/urls';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

import * as _ from 'lodash';

@Component({
	selector: 'app-upload-stocks',
	templateUrl: './upload-stocks.component.html',
	styleUrls: ['./upload-stocks.component.scss']
})

export class UploadStocksComponent {

	onUploadClick = false;
	fileToUpload = null;
	uploading = false;
	rowErroObj = null;

	last_uploaded = null;
	userLevel = null;
	allVendors = [];
	vendorId = null;
	constructor(private apiService: ApiService, private notifyService: NotifyService, private authService: AuthService) {
		this.userLevel = this.authService.userDetails?.userlevel;
	}

	ngOnInit() {
		if (this.userLevel == 1) {
			this.apiService.get('all-vendors').then((data: any) => {
				if (data && data.data) {
					this.allVendors = data.data;
				}
			}).catch(err => {
				this.allVendors = [];
			})
		} else {
			this.getData();
		}
	}

	getData() {
		this.last_uploaded = null;
		this.apiService.get('last-uploaded-time').then((data: any) => {
			if (data && data.data) {
				this.last_uploaded = data.data.created_at;
			}
		}).catch(err => {
		})
	}

	selectExcel(event) {
		if (event.target.files && event.target.files.length) {
			this.fileToUpload = event.target.files[0];
		}
	}

	upload() {
		this.onUploadClick = true;
		if (this.userLevel == 1 && this.vendorId == null) {
			return;
		}
		if (this.fileToUpload) {
			this.rowErroObj = null;
			this.uploading = true;
			this.apiService.postWithFile("stocks-import", {vendor_id: this.vendorId}, {
				file: this.fileToUpload,
				param: 'file',
				name: "file"
			})
				.then((data: any) => {
					(<any>document.getElementById("upload_file")).value = "";
					this.fileToUpload = null;
					this.uploading = false;
					this.rowErroObj = null;
					this.onUploadClick = false;
					if (!_.isEmpty(data.data)) {
						this.rowErroObj = data.data;
					} else if (data.status == 'success') {
						this.notifyService.show({
							title: 'Success',
							message: data.message
						});
						this.getData();
					} else {
						this.notifyService.show({
							title: 'Error',
							type: 'error',
							message: 'File content changed. Please reselect the file.'
						}, 'error');
					}
				}, err => {
					this.onUploadClick = false;
					(<any>document.getElementById("upload_file")).value = "";
					this.fileToUpload = null;
					this.uploading = false;
					this.rowErroObj = null;
					this.notifyService.show({
						title: 'Error',
						type: 'error',
						message: err.message || 'File content changed. Please reselect the file.'
					}, 'error');
				});
		}
	}

	downloadSampleExcel() {
		window.open(URLS.PUBLIC_FOLDER+'PTL_Import_Sheet.xlsx', '_blank').focus();
	}
}
