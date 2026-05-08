import { Component, HostListener, Input, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit {
  @Input() latest_news_data: any;

  @Input() navBar_data: any;

  @Input() header__white: string | undefined;

  headerSticky: boolean = false;
  showCart: boolean = false;
  showSidebar: boolean = false;
  showHomeDropdown: boolean = false;
  showCoursesDropdown: boolean = false;
  showBlogDropdown: boolean = false;
  showPagesDropdown: boolean = false;
  showHelpSupport: boolean = false;
  fontColor: string = 'white';

  // cart quantity
  count = 1;
  countTwo = 1;
  countThree = 1;

  sidebarButtonColor = 'white';

  // sticky nav
  @HostListener('window:scroll', ['$event']) onscroll() {
    // this.headerSticky = true
    if (window.scrollY > 99) {
      this.headerSticky = true;

      this.fontColor = '#0088DD';

      this.sidebarButtonColor = 'white';
    } else {
      this.headerSticky = false;
      this.fontColor = 'white';
      this.sidebarButtonColor = 'black';
    }
  }

  // handleSidebar
  handleSidebar() {
    this.showSidebar = true;
  }
  handleSidebarClose() {
    this.showSidebar = false;
  }

  // home dropdown
  homeDropdown() {
    this.showHomeDropdown = !this.showHomeDropdown;
  }
  // coursesDropdown
  coursesDropdown() {
    this.showCoursesDropdown = !this.showCoursesDropdown;
  }

  // blogDropdown
  blogDropdown() {
    this.showBlogDropdown = !this.showBlogDropdown;
  }
  // pagesDropDown
  pagesDropDown() {
    this.showPagesDropdown = !this.showPagesDropdown;
  }

  //help&supportDropDown
  helpSupportDropDown() {
    this.showHelpSupport = !this.showHelpSupport;
  }

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.getCurrentUrl();
  }

  getCurrentUrl() {
    ///this.currentUrl=this.router.url
    ////console.log(this.currentUrl)
  }

  /**----login button link details------- */
  navbar_button = [
    {
      id: '4',
      mainNavName: 'Login',
      mainNavLink:
        'https://srilankancargo.ibsplc.aero/icargoneoportal/app/main/#/app'
        //'https://www.srilankancargo.com/icargologin/'
        //'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
    },
  ];

  navBarButtonRedirectionHandler(url: string) {
    /**----open the link in a new window------ */
    window.open(url, '_blank');
  }
}
