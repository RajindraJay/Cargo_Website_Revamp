import { Component, Input, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-vertical-material-tab',
  templateUrl: './vertical-material-tab.component.html',
  styleUrls: ['./vertical-material-tab.component.scss']
})
export class VerticalMaterialTabComponent implements OnInit {
  @Input() verticalTabData:any


  selectedTab=0;
  incoming=0;
  
  constructor(private contentService: ContentServices) { }

  ngOnInit(): void {
    
    if(window.location.pathname!="/products/special-services"){
      console.log("not right url")
    }else{
      console.log("right url")
      if(this.selectedTab==0){
        console.log(this.selectedTab)
        this.selectedTab=this.contentService.getMessage();
      }else{
        this.selectedTab=0;
        this.selectedTab=this.contentService.getMessage();
        console.log(this.selectedTab)
      }
    }
  
    // if(window.location.pathname!="/products/special-services"){
    //     console.log("not right url")
    //     this.incoming=0;
    //     this.selectedTab=0;
    // }else{
    //   console.log("right url")
    //   if(this.selectedTab>0){
    //     console.log(this.selectedTab+ "greater than zero")
    //     this.selectedTab=0;
    //     this.incoming=this.contentService.getMessage();
    //     this.selectedTab=this.incoming
    //   }else{
    //     console.log(this.selectedTab+" zero")
    //     this.incoming=this.contentService.getMessage();
    //     this.selectedTab=this.incoming
    //   }
      
      
    // }

  }
 
 

}
