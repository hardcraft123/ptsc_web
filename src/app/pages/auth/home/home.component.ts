import { Component } from '@angular/core';
import { SharedService } from 'app/shared/services/shared.service';
@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss']
})

export class HomeComponent {
    currentUser = null;

    constructor(private sharedService: SharedService) {
        this.currentUser = this.sharedService.getCurrentUser() || null;
    }

    ngOnInit() {
    }
}
