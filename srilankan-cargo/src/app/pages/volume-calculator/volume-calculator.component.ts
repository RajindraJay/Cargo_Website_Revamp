import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-volume-calculator',
  templateUrl: './volume-calculator.component.html',
  styleUrls: ['./volume-calculator.component.scss']
})
export class VolumeCalculatorComponent implements OnInit {
 
     /*-----Main Banner-----------*/
     volumeCalculator = [
      {
        id: '1',
        banner_heading: 'Volume Calculator',
        banner_desc:
          "Calculate the volumetric weight of your shipment usind the volume calculator",
        banner_image: 'assets/images/volume-calculator/product-banner.jpg',
      },
    ];

    value1:any = 'false';
    value2:any = 'false';
    value3:any = 'false';
    value4:any = 'false';

    newlenght: any
    newwidth: any
    newheight: any
    newpieces: any

    selectedCubiccm:any = ""
    selectedCubicm:any = ""
 
  constructor(private contentServices: ContentServices) { }
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP010',
    CompoentList: ['COM058'],
    LanguageCode: 'CLG001',
  };
  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.volumeCalculator = JSON.parse(result[0].subComponent);
    });
  }

  getLenth(newLenght:string) {
    if(parseInt(newLenght) > 0){
          this.value1 = true;
          this.newlenght = newLenght;
    }
    else{
          this.value1 = false;
          this.newlenght = newLenght;
    }
    if(this.value1 && this.value2 && this.value3 && this.value4){
      var inputValue = (this.newwidth*this.newlenght*this.newheight*this.newpieces)/1;
      var inputValue1 = (this.newwidth*this.newlenght*this.newheight*this.newpieces)/1000000;
      if( inputValue && inputValue1){
        this.selectedCubiccm = inputValue.toString() + ' CBCM';
        this.selectedCubicm = inputValue1.toString() + ' CBM';
      }
      
    }
    else{
      this.selectedCubiccm = "";
      this.selectedCubicm = "";
    }
    //console.log(newLenght)
  }
  getWidth(newwidth:string) {
    if(parseInt(newwidth) > 0){
      this.value2 = true;
      this.newwidth = newwidth;
  }
  else{
      this.value2 = false;
      this.newwidth = newwidth;
  }
  if(this.value1 && this.value2 && this.value3 && this.value4){
    var inputValue = (this.newwidth*this.newlenght*this.newheight*this.newpieces)/1;
    var inputValue1 = (this.newwidth*this.newlenght*this.newheight*this.newpieces)/1000000;
    if( inputValue && inputValue1){
      this.selectedCubiccm = inputValue.toString() + ' CBCM';
      this.selectedCubicm = inputValue1.toString() + ' CBM';
    }
  }
  else{
    this.selectedCubiccm = "";
    this.selectedCubicm = "";
  }
    //console.log(newwidth)
  }
  getHeight(newheight: string) {
    if(parseInt(newheight) > 0){
      this.value3 = true;
      this.newheight = newheight;
  }
  else{
      this.value3 = false;
      this.newheight = newheight;
  }
  if(this.value1 && this.value2 && this.value3 && this.value4){
    var inputValue = (this.newwidth*this.newlenght*this.newheight*this.newpieces)/1;
    var inputValue1 = (this.newwidth*this.newlenght*this.newheight*this.newpieces)/1000000;
    if( inputValue && inputValue1){
      this.selectedCubiccm = inputValue.toString() + ' CBCM';
      this.selectedCubicm = inputValue1.toString() + ' CBM';
    }
  }
  else{
    this.selectedCubiccm = "";
    this.selectedCubicm = "";
  }
    //console.log(newheight)
  }
  getPieces(newpieces: string) {
    if(parseInt(newpieces) > 0){
      this.value4 = true;
      this.newpieces = newpieces;
  }
  else{
      this.value4 = false;
      this.newpieces = newpieces;
  }
  if(this.value1 && this.value2 && this.value3 && this.value4){
    var inputValue = (this.newwidth*this.newlenght*this.newheight*this.newpieces)/1;
    var inputValue1 = (this.newwidth*this.newlenght*this.newheight*this.newpieces)/1000000;
    if( inputValue && inputValue1){
      this.selectedCubiccm = inputValue.toString() + ' CBCM';
      this.selectedCubicm = inputValue1.toString() + ' CBM';
    }
  }
  else{
    this.selectedCubiccm = "";
    this.selectedCubicm = "";
  }
    //console.log(newpieces)
  }

}
