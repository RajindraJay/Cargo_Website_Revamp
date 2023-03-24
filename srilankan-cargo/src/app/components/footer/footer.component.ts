import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  @Input() footer_data:any

  footerDescription="Since 1979, SriLankan Airlines has taken Sri Lanka to the world and brought the world to Sri Lanka. Today, the Airline connects to a global network of 34 destinations in 21 countries, using an all- Airbus fleet of widebody and narrowbody aircraft. SriLankan Airlines also maintains an extensive network of partners through which it connects to over 200 destinations, worldwide.";
  
  footer_socialMedia=[
    {
      id:"1",
      media_icon:"bi bi-linkedin",
      media_link:"https://www.linkedin.com/showcase/srilankanengineering/"
    },
    {
      id:"2",
      media_icon:"bi bi-facebook",
      media_link:"https://www.facebook.com/flysrilankan"
    },
    {
      id:"3",
      media_icon:"bi bi-twitter",
      media_link:"https://twitter.com/flysrilankan"
    },
    {
      id:"4",
      media_icon:"bi bi-youtube",
      media_link:"https://www.youtube.com/channel/UCU_e10UGVQS8JikgDpwvdag"
    },
    {
      id:"5",
      media_icon:"bi bi-instagram",
      media_link:"https://www.instagram.com/srilankanairlinesofficial/"
    }
  ]

  top_nav_links=[
    {
      id:"1",
      label:"Login",
      link:"http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login"
    },
    {
      id:"2",
      label:"Bag it",
      link:""
    },
    {
      id:"3",
      label:"Mobile App",
      link:""
    },
    {
      id:"4",
      label:"Statistics",
      link:"/ground-handling/statistics"
    },
    {
      id:"5",
      label:"Flight Schedule",
      link:"/about-us/flight-schedule"
    },
    {
      id:"6",
      label:"Reservations",
      link:"http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login"
    },
  ]





  footer_policies=[
    {
      id:"1",
      label:"Privacy Policy",
      link:"https://www.srilankan.com/en_uk/Corporate/privacy-policy"
    },
    {
      id:"2",
      label:"Cookie Policy",
      link:"https://www.srilankan.com/en_uk/Corporate/cookie-policy"
    },
    {
      id:"3",
      label:"Legal Notice",
      link:"https://www.srilankan.com/en_uk/Corporate/legal-notice"
    },
    {
      id:"4",
      label:"Ⓒ 2023 SriLankan IT Systems. All rights reserved",
      link:""
    },
  ]

  constructor(private router:Router) { }


ngOnInit(): void {
  }


  redirectTo(url:string){
    console.log(url)
    if(url.includes("http")){
      window.location.replace(url)
    }else{
      this.router.navigate([url])
    }
  }



}
