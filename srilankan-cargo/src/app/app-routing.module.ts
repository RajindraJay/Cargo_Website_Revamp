import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MasterPageComponent } from './master-page/master-page.component';
import { AboutSrilankanCargoComponent } from './pages/about-srilankan-cargo/about-srilankan-cargo.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { CargoCenterComponent } from './pages/cargo-center/cargo-center.component';
import { ChargesComponent } from './pages/charges/charges.component';
import { ConditionsComponent } from './pages/conditions/conditions.component';
import { FacilitiesComponent } from './pages/facilities/facilities.component';
import { FlightScheduleComponent } from './pages/flight-schedule/flight-schedule.component';
import { GroundHandlingComponent } from './pages/ground-handling/ground-handling.component';
import { GsaAdvertisementsComponent } from './pages/gsa-advertisements/gsa-advertisements.component';
import { HandlingReliabilityComponent } from './pages/handling-reliability/handling-reliability.component';
import { HelpSupportComponent } from './pages/help-support/help-support.component';
import { HomeComponent } from './pages/home/home.component';
import { NewsHighlightsComponent } from './pages/news-highlights/news-highlights.component';
import { OurFleetComponent } from './pages/our-fleet/our-fleet.component';
import { OurNetworkPgComponent } from './pages/our-network-pg/our-network-pg.component';
import { OurStoryComponent } from './pages/our-story/our-story.component';
import { ProductCategoriesPgComponent } from './pages/product-categories-pg/product-categories-pg.component';
import { ProductsComponent } from './pages/products/products.component';
import { RequestQuoteComponent } from './pages/request-quote/request-quote.component';
import { RestrictedCommoditiesComponent } from './pages/restricted-commodities/restricted-commodities.component';
import { SingleNewsPageComponent } from './pages/single-news-page/single-news-page.component';
import { SpecialServicesComponent } from './pages/special-services/special-services.component';
import { StatisticsComponent } from './pages/statistics/statistics.component';
import { UldsPgComponent } from './pages/ulds-pg/ulds-pg.component';
import { VolumeCalculatorComponent } from './pages/volume-calculator/volume-calculator.component';
import { ContactDetailsComponent } from './pages/contact-details/contact-details.component';
import { CertificationsAndStandardsComponent } from './pages/certifications-and-standards/certifications-and-standards.component';


const routes: Routes = [
  {
    path:'',
    redirectTo:'/home',
    pathMatch:'full'
  },
  {
    component:MasterPageComponent,
    path:'',
    children:[
      {
        component:HomeComponent,
        path:'home'
      },
      {
        component:AboutUsComponent,
        path:'about-us',
        children:[
          {
            component:AboutSrilankanCargoComponent,
            path: 'about-cargo',
            data: {
              title: 'About-cargo',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'About Us / About Srilankan Cargo',
                  url: ''
                }
              ]
            },
          },
          {
            component:OurStoryComponent,
            path:'our-story',
            data:{
              title:'Our Story',
              breadcrumb:[
                {
                  label:'Home',
                  url:'/home'
                },
                {
                  label: 'About Us / About Srilankan Cargo',
                  url: '/about-us/about-cargo'
                },
                {
                  label:'Our Story',
                  url:''
                }
              ]
            }
          },
          {
            component:OurFleetComponent,
            path:'our-fleet',
            data:{
              title:'Our Fleet',
              breadcrumb:[
                {
                  label:'Home',
                  url:'/home'
                },
                {
                  label: 'About Us / About Srilankan Cargo',
                  url: '/about-us/about-cargo'
                },
                {
                  label:'Our Fleet',
                  url:''
                }
              ]
            }
          },
          {
            component:OurNetworkPgComponent,
            path:'our-network',
            data:{
              title:'Our Network',
              breadcrumb:[
                {
                  label:'Home',
                  url:'/home'
                },
                {
                  label: 'About Us / About Srilankan Cargo',
                  url: '/about-us/about-cargo'
                },
                {
                  label:'Our Network',
                  url:''
                }
              ]
            }
          },
          {
            component:FlightScheduleComponent,
            path:'flight-schedule',
            data:{
              title:'Flight Schedule',
              breadcrumb:[
                {
                  label:'Home',
                  url:'/home'
                },
                {
                  label:'About Us / Flight Schedule',
                  url:''
                }
              ],
              origin: 'value1',
              destination: 'value2',
              date: 'value3'
            }
          },
          {
            component:NewsHighlightsComponent,
            path:'news-highlights',
            data:{
              title:'News Highlights',
              breadcrumb:[
                {
                  label:'Home',
                  url:'/home'
                },
                {
                  label:'About Us / News Highlights',
                  url:''
                }
              ]
            }
          },
          {
            component:UldsPgComponent,
            path:'ulds',
            data:{
              title:'ULDs',
              breadcrumb:[
                {
                  label:'Home',
                  url:'/home'
                },
                {
                  label:'About Us / ULDs',
                  url:''
                }
              ]
            }
          },
          {
            component:GsaAdvertisementsComponent,
            path:'gsa-advertisement',
            data:{
              title:'GSA-Advertisements',
              breadcrumb:[
                {
                  label:'Home',
                  url:'/home'
                },
                {
                  label:'About Us / GSA-Advertisements',
                  url:''
                }
              ]
            }
          },
          {
            component:CertificationsAndStandardsComponent,
            path:'certifications-and-standards',
            data:{
              title:'Certifications & Standards',
              breadcrumb:[
                {
                  label:'Home',
                  url:'/home'
                },
                {
                  label:'About Us / Certifications & Standards',
                  url:''
                }
              ]
            }
          },
          {
            component:SingleNewsPageComponent,
            path:'news-highlights/news-details',
          }
        ]
      },
      {
        component:ProductsComponent,
        path:'products',
        children:[
          {
            component:ProductCategoriesPgComponent,
            path: 'product-categories',
            data: {
              title: 'product categories',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Products / Product Categories',
                  url: ''
                }
              ]
            },
          },
          {
            component:SpecialServicesComponent,
            path: 'special-services',
            data: {
              title: 'Special Services',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Products / Special Services',
                  url: ''
                }
              ]
            },
          },
          {
            component:RequestQuoteComponent,
            path: 'request-quote',
            data: {
              title: 'request-quote',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Products / Request Quote',
                  url: ''
                }
              ]
            },
          }
        ]
      },
      {
        component:GroundHandlingComponent,
        path:'ground-handling',
        children:[
          {
            component:CargoCenterComponent,
            path: 'cargo-center',
            data: {
              title: 'Cargo Centre',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Ground Handling / Cargo Centre',
                  url: ''
                }
              ]
            },
          },
          {
            component:HandlingReliabilityComponent,
            path: 'handling-reliability',
            data: {
              title: 'Handling Reliability',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Ground Handling / Handling Reliability',
                  url: ''
                }
              ]
            },
          },
          {
            component:FacilitiesComponent,
            path: 'facilities',
            data: {
              title: 'Facilities',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Ground Handling / Facilities',
                  url: ''
                }
              ]
            },
          },
          {
            component:ChargesComponent,
            path: 'charges',
            data: {
              title: 'Charges',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Ground Handling / Charges',
                  url: ''
                }
              ]
            },
          },
          {
            component:StatisticsComponent,
            path: 'statistics',
            data: {
              title: 'Statistics',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Ground Handling / Statistics',
                  url: ''
                }
              ]
            },
          }
        ]
      },
      {
        component:HelpSupportComponent,
        path:'help-support',
        children:[
          {
            component:ContactDetailsComponent,
            path: 'contact-details',
            data: {
              title: 'Contact Details',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Help & Support / Contact Details',
                  url: ''
                }
              ]
            },
          },
          {
            component:VolumeCalculatorComponent,
            path: 'volume-calculator',
            data: {
              title: 'Volume Calculator',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Help & Support / Volume Calculator',
                  url: ''
                }
              ]
            },
          },
          {
            component:RestrictedCommoditiesComponent,
            path: 'restricted-commodities',
            data: {
              title: 'Restricted Commodities',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Help & Support / Restricted Commodities',
                  url: ''
                }
              ]
            },
          },
          {
            component:ConditionsComponent,
            path: 'conditions',
            data: {
              title: 'Conditions of Carriage',
              breadcrumb: [
                {
                  label: 'Home',
                  url: '/home'
                },
                {
                  label: 'Help & Support / Conditions of Carriage',
                  url: ''
                }
              ]
            },
          },
          
        ]
      }
    
    ]
  }
];




@NgModule({
  imports: [RouterModule.forRoot(routes,{scrollPositionRestoration: 'enabled'}),],
  exports: [RouterModule]
})
export class AppRoutingModule { }





