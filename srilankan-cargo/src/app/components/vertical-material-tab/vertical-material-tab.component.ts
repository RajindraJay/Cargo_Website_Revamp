import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-vertical-material-tab',
  templateUrl: './vertical-material-tab.component.html',
  styleUrls: ['./vertical-material-tab.component.scss']
})
export class VerticalMaterialTabComponent implements OnInit {
  @Input() verticalTabData:any

  //get imahe array length
  imageArrayLength:any

  constructor() { }

  ngOnInit(): void {
    // this.imageArrayLength=this.verticalTabData.thumb_images.length;
    // console.log(this.imageArrayLength)
    console.log(this.verticalTabData.thumb_images)
  }

}
