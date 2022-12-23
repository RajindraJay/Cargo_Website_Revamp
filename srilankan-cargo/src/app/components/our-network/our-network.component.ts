import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-network',
  templateUrl: './our-network.component.html',
  styleUrls: ['./our-network.component.scss'],
})
export class OurNetworkComponent implements OnInit {
  @Input() ourNetworkImage: any;
  @Input() worldWideOffices: any;

  selectedLocationName: any;
  selectedLocationAddress: any;
  selectedLocationExportExtension: any;
  selectedLocationReservationExtension: any;
  selectedLocationImportsExtension: any;
  selectedLocationFax: any;
  selectedLocationEmail: any;
  selectedLocationImage: any;
  splittedArray: any;
  constructor() {}

  ngOnInit(): void {
    /*--------On select Change the location address------*/
    //onLoad Selected Location Details
    this.selectedLocationName = this.worldWideOffices[0]['locationName'];
    this.selectedLocationAddress = this.worldWideOffices[0]['locationAddress'];
    this.selectedLocationExportExtension = this.worldWideOffices[0]['exportsExtension'];
    this.selectedLocationReservationExtension = this.worldWideOffices[0]['reservationsExtension'];
    this.selectedLocationImportsExtension = this.worldWideOffices[0]['importsExtension'];
    this.selectedLocationFax = this.worldWideOffices[0]['fax'];
    this.selectedLocationEmail = this.worldWideOffices[0]['email'];
    this.selectedLocationImage = this.worldWideOffices[0]['locationImage'];
    //onLoad Split Loacation address by comma
    this.splittedArray = this.splitLocationAddressByComma(
      this.selectedLocationAddress
    );
  }

  //address splitting function

  splitLocationAddressByComma(selectedProduct: any) {
    return selectedProduct.split(',');
  }


  /*----onclick get value------*/
  selectedItem="Colombo"
  onClickGetLocation(event:any){
      this.selectedItem=event.target.innerText
      /*-----location id-------------*/
      console.log(event.target.childNodes[1].innerText)


      for (let i in this.worldWideOffices) {
        if (this.selectedItem == this.worldWideOffices[i]['locationName']) {
          this.selectedLocationName = this.worldWideOffices[i]['locationName'];
          this.selectedLocationAddress =
            this.worldWideOffices[i]['locationAddress'];
          /*get the location and split the location by comma*/
          this.splittedArray = this.splitLocationAddressByComma(
            this.selectedLocationAddress
          );
          this.selectedLocationExportExtension;
          this.selectedLocationReservationExtension =
            this.worldWideOffices[i]['reservationsExtension'];
          this.selectedLocationImportsExtension =
            this.worldWideOffices[i]['importsExtension'];
          this.selectedLocationFax = this.worldWideOffices[i]['fax'];
          this.selectedLocationEmail = this.worldWideOffices[i]['email'];
          this.selectedLocationImage = this.worldWideOffices[i]['locationImage'];
        }
      }
  }
}
