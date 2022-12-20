
import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';


@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  currentUrl:any

  constructor(private router: Router) { 
    
  }

  ngOnInit(): void {
    this.getCurrentUrl()
  }
  
  getCurrentUrl(){
    this.currentUrl=this.router.url
    console.log(this.currentUrl)
  }

  




  
 

}
