
import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  

  constructor() { }

  ngOnInit(): void {
    
  }

 hoverClassName:String="dropdown-menu";
dropTrigger:boolean=false;
 dropDownOpenTrigger(){
  this.dropTrigger=!this.dropTrigger;
  if(this.dropTrigger==true){
    this.hoverClassName="dropdown-menu show";
  }else{
    this.hoverClassName="dropdown-menu";
  }
 }


  
 

}
