import {
  Component, OnInit, ViewChild, OnDestroy,
  ElementRef, AfterViewInit, ChangeDetectorRef, HostListener
} from "@angular/core";
import { ROUTES } from './vertical-menu-routes.config';
import { HROUTES } from '../horizontal-menu/navigation-routes.config';

import { Router } from "@angular/router";
import { TranslateService } from '@ngx-translate/core';
import { customAnimations } from "../animations/custom-animations";
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConfigService } from '../services/config.service';
import { Subscription } from 'rxjs';
import { LayoutService } from '../services/layout.service';
import { SharedService } from "../services/shared.service";
import { AuthService } from "../auth/auth.service";


@Component({
  selector: "app-sidebar",
  templateUrl: "./vertical-menu.component.html",
  animations: customAnimations
})
export class VerticalMenuComponent implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('toggleIcon') toggleIcon: ElementRef;
  public menuItems: any[];
  level: number = 0;
  logoUrl = 'assets/img/iscsson.png';
  public config: any = {};
  protected innerWidth: any;
  layoutSub: Subscription;
  configSub: Subscription;
  perfectScrollbarEnable = true;
  collapseSidebar = false;
  resizeTimeout;
  userLevel = null;
  hideSecondMenu = false;

  menus = {
    dashboard: false,
    user_master: false,
    customer_master: false,
    order_master: false,
    challan_list: false,
    outstanding_master: false,
    stock_master: false,
    upload_stock: false,
    option_master: false,
    search_history: false,
    search_report: false,
    push_notification: false,
    search_size: false,
    product_group: false,
    quality_master: false,
    find_nearestsize: true,
    orders:true,
    challans:true,
    outstandings:true
  }

  constructor(
    private router: Router,
    public translate: TranslateService,
    private layoutService: LayoutService,
    private configService: ConfigService,
    private cdr: ChangeDetectorRef,
    private deviceService: DeviceDetectorService,
    private sharedService: SharedService,
    private authService: AuthService

  ) {
    this.config = this.configService.templateConf;
    this.innerWidth = window.innerWidth;
    this.userLevel = this.authService.userDetails?.userlevel;
console.log(this.userLevel);
    if (this.userLevel == 1) {
      if (this.authService.userDetails?.menus) {
        this.authService.userDetails.menus.split(',').forEach(key => {
          this.menus[key] = true;
        })
      }
    } else {
      this.menus['upload_stock'] = true;
    }

    this.isTouchDevice();
  }


  ngOnInit() {
    this.menuItems = ROUTES;
    this.hideSecondMenu = !!localStorage.getItem('client_mobile_no');
    const hasMobile = localStorage.getItem('client_mobile_no');
    console.log("===========>"+this.hideSecondMenu+"<============");
    



  }

  ngAfterViewInit() {

    this.configSub = this.configService.templateConf$.subscribe((templateConf) => {
      if (templateConf) {
        this.config = templateConf;
      }
      this.loadLayout();
      this.cdr.markForCheck();

    });

    this.layoutSub = this.layoutService.overlaySidebarToggle$.subscribe(
      collapse => {
        if (this.config.layout.menuPosition === "Side") {
          this.collapseSidebar = collapse;
        }
      });

  }


  @HostListener('window:resize', ['$event'])
  onWindowResize(event) {
      if (this.resizeTimeout) {
          clearTimeout(this.resizeTimeout);
      }
      this.resizeTimeout = setTimeout((() => {
        this.innerWidth = event.target.innerWidth;
          this.loadLayout();
      }).bind(this), 500);
  }

  loadLayout() {

    if (this.config.layout.menuPosition === "Top") { // Horizontal Menu
      if (this.innerWidth < 1200) { // Screen size < 1200
        this.menuItems = HROUTES;
      }
    }
    else if (this.config.layout.menuPosition === "Side") { // Vertical Menu{
      this.menuItems = ROUTES;
      console.log(this.menuItems);
    }




    if (this.config.layout.sidebar.backgroundColor === 'white') {
      this.logoUrl = 'assets/img/paptech_logo.jpeg';
    }
    else {
      this.logoUrl = 'assets/img/paptech_logo.jpeg';
    }

    if(this.config.layout.sidebar.collapsed) {
      this.collapseSidebar = true;
    }
    else {
      this.collapseSidebar = false;
    }
  }

  toggleSidebar() {
    let conf = this.config;
    conf.layout.sidebar.collapsed = !this.config.layout.sidebar.collapsed;
    this.configService.applyTemplateConfigChange({ layout: conf.layout });

    setTimeout(() => {
      this.fireRefreshEventOnWindow();
    }, 300);
  }

  fireRefreshEventOnWindow = function () {
    const evt = document.createEvent("HTMLEvents");
    evt.initEvent("resize", true, false);
    window.dispatchEvent(evt);
  };

  CloseSidebar() {
    this.layoutService.toggleSidebarSmallScreen(false);
  }

  isTouchDevice() {

    const isMobile = this.deviceService.isMobile();
    const isTablet = this.deviceService.isTablet();

    if (isMobile || isTablet) {
      this.perfectScrollbarEnable = false;
    }
    else {
      this.perfectScrollbarEnable = true;
    }

  }


  ngOnDestroy() {
    if (this.layoutSub) {
      this.layoutSub.unsubscribe();
    }
    if (this.configSub) {
      this.configSub.unsubscribe();
    }

  }

  logout() {
    this.sharedService.setCurrentUser(false);
    localStorage.removeItem('x-auth-token');
    this.router.navigate(['/un-auth']);
    localStorage.clear();
  }

}
