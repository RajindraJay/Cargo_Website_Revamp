import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';
import { NgbActiveModal, NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { ContactModelComponent } from '../components/contact-model/contact-model.component';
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
      ComponentCode:"COM073",
      mainNavName:"Home",
      mainNavLink:"/home",
      subNavs:[],
    },
    {
      id:"2",
      ComponentCode:"COM073",
      mainNavName:"About Us",
      mainNavLink:"/~",
      dropDown:"menu-item-has-children has-droupdown",
      subNavs:[
        {
          subNavName:"About SriLankan Cargo",
          //subNavName:"Srilankan Cargo",
          subNavLink:"/about-us/about-cargo"
        },
        {
          subNavName:"Our Network",
          subNavLink:"/about-us/our-network"
        },
        {
          subNavName:"Flight Schedule",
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
          subNavName:"News Highlights",
          subNavLink:"/about-us/news-highlights"
        },
        {
          subNavName:"GSA Advertisements",
          subNavLink:"/about-us/gsa-advertisement"
        },
        {
          subNavName:"Certifications & Standards",
          subNavLink:"/about-us/certifications-and-standards"
        }
      ],
    },
    {
      id:"2",
      ComponentCode:"COM073",
      mainNavName:"Products",
      mainNavLink:"/~",
      dropDown:"menu-item-has-children has-droupdown",
      subNavs:[
        {
          subNavName:"Product Categories",
          subNavLink:"/products/product-categories"
        },
        {
          subNavName:"Special Services",
          subNavLink:"/products/special-services"
        },
        {
          subNavName:"Request Quote",
          subNavLink:"/products/request-quote"
        },

      ],
    },
    {
      id:"3",
      ComponentCode:"COM073",
      mainNavName:"Ground Handling",
      mainNavLink:"/~",
      dropDown:"menu-item-has-children has-droupdown",
      subNavs:[
        {
          subNavName:"Cargo Centre",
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
      ComponentCode:"COM073",
      mainNavName:"Help & Support",
      mainNavLink:"/~",
      dropDown:"menu-item-has-children has-droupdown",
      subNavs:[
        {
          subNavName:"Contact Us",
          subNavLink:"/help-support/contact-details"
        },
        {
          subNavName:"Volume Calculator",
          subNavLink:"/help-support/volume-calculator"
        },
        {
          subNavName:"Restricted Commodities",
          subNavLink:"/help-support/restricted-commodities"
        },
        {
          subNavName:"Conditions Of Carriage",
          subNavLink:"/help-support/conditions"
        }
      ],
    },

   ]

subNavLink = [{
  subNavName:"ULDs",
  subNavLink:"/about-us/ulds"
}]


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

  datas :any = {
    PageCode : "PA002",
    InnerPageCode : "IP019",
    CompoentList : ["COM073","COM074"],
    LanguageCode : "CLG001",
  }
  newsHeadlineList: any;
  constructor(private contentService:ContentServices,private modalService: NgbModal) {
    // this.city=test();
    // console.log(this.city);
   }
   openContactModal(){
    $("#myForm").css("display", "block");
    $('#open').hide();
    $('#close').show();
   }
  
  closeForm() {
    $('#myForm').hide();
    $('#open').show();
    $('#close').hide();
  }
  ngOnInit(): void {
    $('#close').hide();
  //  // console.log(this.city);
  //   this.contentService.getAllComponents(this.datas).subscribe((result) => {
  //     this.navLinks = JSON.parse(result[0].subComponent);
  //     this.subNavLink = JSON.parse(result[1].subComponent);
  //     //this.navLinks.push(this.subNavLink)
  //     //this.navLinks[1].subNavs.push(this.subNavLink);
  //     var obj = {};
  //     for(var i = 0; i < this.subNavLink.length; i++){
  //       this.subNavLink.push({subNavLink:this.subNavLink[i].subNavLink,subNavName:this.subNavLink[i].subNavName})
  //       //this.navLinks[1].subNavs.push({subNavName:this.subNavLink[i].subNavLink,subNavLink:this.subNavLink[i].subNavName})
  //       this.navLinks[1].subNavs[1]["subNavLink"]= this.subNavLink[i].subNavLink;
  //       this.navLinks[1].subNavs[1]["subNavName"] = this.subNavLink[i].subNavName;
  //       //this.navLinks[1].subNavs.concat(this.subNavLink);
  //     }
  //     this.navLinks[1].subNavs[0].subNavLink = this.subNavLink[0].subNavLink;
  //     this.navLinks[1].subNavs[0].subNavName = this.subNavLink[0].subNavName;
  //     this.navLinks[1].subNavs = JSON.parse(result[1].subComponent)[1];
  //   });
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


