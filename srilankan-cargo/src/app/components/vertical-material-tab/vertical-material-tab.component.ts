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

  
  constructor(private contentService: ContentServices) { }

  ngOnInit(): void {
    
    const incoming=this.contentService.getMessage();
    if(incoming!=undefined){
      this.selectedTab=incoming
    }else{
      this.selectedTab=0;
    }

  }
 
 

}
