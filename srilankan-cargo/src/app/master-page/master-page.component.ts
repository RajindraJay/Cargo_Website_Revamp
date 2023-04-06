import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';
declare let $:any

// declare function test():any;
@Component({
  selector: 'app-master-page',
  templateUrl: './master-page.component.html',
  styleUrls: ['./master-page.component.scss']
})

export class MasterPageComponent implements OnInit {

  navLinks=[
    {
      id:"1",
      mainNavName:"Home",
      mainNavLink:"/home",
      subNavs:[],
    },
    {
      id:"2",
      mainNavName:"About Us",
      mainNavLink:"/~",
      dropDown:"menu-item-has-children has-droupdown",
      subNavs:[
        {
          subNavName:"About Srilankan cargo",
          subNavLink:"/about-us/about-cargo"
        },
        {
          subNavName:"Our network",
          subNavLink:"/about-us/our-network"
        },
        {
          subNavName:"Flight schedule",
          subNavLink:"/about-us/flight-schedule"
        },
        {
          subNavName:"Fleet",
          subNavLink:"/about-us/our-fleet"
        },
        {
          subNavName:"ULDs",
          subNavLink:"/about-us/ulds"
        },
        {
          subNavName:"News highlights",
          subNavLink:"/about-us/news-highlights"
        },
        {
          subNavName:"GSA advertisements",
          subNavLink:"/about-us/gsa-advertisement"
        }
      ],
    },
    {
      id:"2",
      mainNavName:"Products",
      mainNavLink:"/~",
      dropDown:"menu-item-has-children has-droupdown",
      subNavs:[
        {
          subNavName:"Product categories",
          subNavLink:"/products/product-categories"
        },
        {
          subNavName:"Special Services",
          subNavLink:"/products/special-services"
        },
        {
          subNavName:"Request a quote",
          subNavLink:"/products/request-quote"
        },
       
      ],
    },
    {
      id:"3",
      mainNavName:"Ground Handling",
      mainNavLink:"/~",
      dropDown:"menu-item-has-children has-droupdown",
      subNavs:[
        {
          subNavName:"cargo center",
          subNavLink:"/ground-handling/cargo-center"
        },
        {
          subNavName:"Facilities",
          subNavLink:"/ground-handling/facilities"
        },
        {
          subNavName:"Handling Reliability",
          subNavLink:"/ground-handling/handling-reliability"
        },
        {
          subNavName:"Charges",
          subNavLink:"/ground-handling/charges"
        },
        {
          subNavName:"Statistics",
          subNavLink:"/ground-handling/statistics"
        },
       
      ],
    },
    {
      id:"4",
      mainNavName:"Help & Support",
      mainNavLink:"/~",
      dropDown:"menu-item-has-children has-droupdown",
      subNavs:[
        {
          subNavName:"volume calculator",
          subNavLink:"/help-support/volume-calculator"
        },
        {
          subNavName:"restricted commodities",
          subNavLink:"/help-support/restricted-commodities"
        },
        {
          subNavName:"conditions of carriage",
          subNavLink:"/help-support/conditions"
        }
      ],
    },
   
   ]




  // city=[];
    // /*------Latest News Default git Data-------*/
  latestNewsItems=[
        {
          ComponentCode: "COM008",
          SequenceNo: 1,
          news_content: "News 01"
        },
        {
          ComponentCode: "COM008",
          SequenceNo: 2,
          news_content: "News 02"
        },
        {
          ComponentCode: "COM008",
          SequenceNo: 3,
          news_content: "News 03"
        }
      ];

  data :any = {
    PageCode : "PA002",
    InnerPageCode : "IP006",
    CompoentList : ["COM008"],
    LanguageCode : "CLG001",
  }
  newsHeadlineList: any;
  constructor(private contentService:ContentServices) {
    // this.city=test();
    // console.log(this.city);
   }

  ngOnInit(): void {
    // console.log(this.city);

    this.contentService.getAllComponents(this.data).subscribe(
      result=>{
        this.latestNewsItems = JSON.parse(result[0].subComponent);
      },
      (error)=>{
        console.log("connection failed");
        // var bar = new $.peekABar({
        //   html: 'Web Site Currently Offline',
        //   position: 'bottom',
        // });
        // bar.show();

      }
    );
  }

}


