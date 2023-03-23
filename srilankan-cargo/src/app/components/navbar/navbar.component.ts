
import { Component, HostListener, Input, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';


@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  @Input() latest_news_data:any
 
  @Input () header__white : string | undefined

  headerSticky : boolean = false;
  showCart : boolean = false;
  showSidebar : boolean = false;
  showHomeDropdown : boolean = false;
  showCoursesDropdown : boolean = false;
  showBlogDropdown : boolean = false;
  showPagesDropdown : boolean = false;
  showHelpSupport:boolean=false;

  // cart quantity
  count = 1;
  countTwo = 1;
  countThree = 1;

// sticky nav
  @HostListener('window:scroll',['$event']) onscroll () {
    // this.headerSticky = true
    if(window.scrollY >90){
      this.headerSticky = true
    }
    else{
      this.headerSticky = false
    }
  }

  // handleSidebar
  handleSidebar () {
    this.showSidebar = true;
  }
  handleSidebarClose () {
    this.showSidebar = false;
  }


  // home dropdown
  homeDropdown () {
    this.showHomeDropdown = !this.showHomeDropdown
  }
  // coursesDropdown
  coursesDropdown () {
    this.showCoursesDropdown = !this.showCoursesDropdown
  }

  // blogDropdown
  blogDropdown () {
    this.showBlogDropdown = !this.showBlogDropdown
  }
  // pagesDropDown
  pagesDropDown () {
    this.showPagesDropdown = !this.showPagesDropdown
  }

  //help&supportDropDown
  helpSupportDropDown() {
    this.showHelpSupport = !this.showHelpSupport
  }


  constructor(private router: Router) { 
    
  }

  ngOnInit(): void {
    this.getCurrentUrl()
  }
  
  getCurrentUrl(){
    ///this.currentUrl=this.router.url
    ////console.log(this.currentUrl)
  }


  /**----login button navigation handler----- */
 navLinks=[
  {
    id:"1",
    mainNavName:"Home",
    mainNavLink:"/home",
    subNavs:[],
  },
  {
    id:"2",
    mainNavName:"About Us",
    mainNavLink:"",
    dropDown:"menu-item-has-children has-droupdown",
    subNavs:[
      {
        subNavName:"About Srilankan cargo",
        subNavLink:"/about-us/about-cargo"
      },
      {
        subNavName:"Our network",
        subNavLink:"/about-us/our-network"
      },
      {
        subNavName:"Flight schedule",
        subNavLink:"/about-us/flight-schedule"
      },
      {
        subNavName:"Fleet",
        subNavLink:"/about-us/our-fleet"
      },
      {
        subNavName:"ULDs",
        subNavLink:"/about-us/ulds"
      },
      {
        subNavName:"News highlights",
        subNavLink:"/about-us/news-highlights"
      },
      {
        subNavName:"GSA advertisements",
        subNavLink:"/about-us/gsa-advertisement"
      }
    ],
  },
  {
    id:"2",
    mainNavName:"Products",
    mainNavLink:"",
    dropDown:"menu-item-has-children has-droupdown",
    subNavs:[
      {
        subNavName:"Product categories",
        subNavLink:"/products/product-categories"
      },
      {
        subNavName:"Special Services",
        subNavLink:"/products/special-services"
      },
      {
        subNavName:"Request a quote",
        subNavLink:"/products/request-quote"
      },
     
    ],
  },
  {
    id:"3",
    mainNavName:"Ground Handling",
    mainNavLink:"",
    dropDown:"menu-item-has-children has-droupdown",
    subNavs:[
      {
        subNavName:"cargo center",
        subNavLink:"/ground-handling/cargo-center"
      },
      {
        subNavName:"Facilities",
        subNavLink:"/ground-handling/facilities"
      },
      {
        subNavName:"Handling Reliability",
        subNavLink:"/ground-handling/handling-reliability"
      },
      {
        subNavName:"Charges",
        subNavLink:"/ground-handling/charges"
      },
      {
        subNavName:"Statistics",
        subNavLink:"/ground-handling/statistics"
      },
     
    ],
  },
  {
    id:"4",
    mainNavName:"Help & Support",
    mainNavLink:"",
    dropDown:"menu-item-has-children has-droupdown",
    subNavs:[
      {
        subNavName:"volume calculator",
        subNavLink:"/help-support/volume-calculator"
      },
      {
        subNavName:"restricted commodities",
        subNavLink:"/help-support/restricted-commodities"
      },
      {
        subNavName:"conditions of carriage",
        subNavLink:"/help-support/conditions"
      }
    ],
  },
 
 ]


 /**----login button link details------- */
 navbar_button=[
  {
    id:"4",
    mainNavName:"Login",
    mainNavLink:"http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login",
  }
 ]

 navBarButtonRedirectionHandler(url:string){
  window.location.replace(url)
 }


  




  
 

}
