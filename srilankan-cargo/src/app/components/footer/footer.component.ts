import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {

  constructor() { }
footerDescription="Since 1979, SriLankan Airlines has taken Sri Lanka to the world and brought the world to Sri Lanka. Today, the Airline connects to a global network of 34 destinations in 21 countries, using an all- Airbus fleet of widebody and narrowbody aircraft. SriLankan Airlines also maintains an extensive network of partners through which it connects to over 200 destinations, worldwide.";
  ngOnInit(): void {
  }

}
