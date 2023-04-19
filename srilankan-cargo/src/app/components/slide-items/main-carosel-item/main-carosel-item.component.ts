import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-carosel-item',
  templateUrl: './main-carosel-item.component.html',
  styleUrls: ['./main-carosel-item.component.scss']
})
export class MainCaroselItemComponent implements OnInit {
  @Input() data: any;

  constructor(private router:Router) { }

  ngOnInit(): void {
  }



  redirectTo(route:string){
    if(route!=="undefined"){
      if(route.includes("http")){
        
        window.open(route,"_blank");

      }else{
        this.router.navigate([route])
      }
    }

  }

}
