import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-contact-details',
  templateUrl: './contact-details.component.html',
  styleUrls: ['./contact-details.component.scss']
})
export class ContactDetailsComponent implements OnInit {

  constructor(private contentService: ContentServices) { }

  cargoContactBanner = [
    {
      id: '1',
     // banner_heading: 'Contact Details',
      banner_heading: 'Contact Us',
      //banner_desc:'SriLankan Cargo Customer support Unit is operational 24/7 and any information related to outbound or inbound shipment could be obtained through below contact numbers.',
      banner_desc:'<h1>Your cargo conversations start here.</h1><p>Discuss your cargo needs by getting in touch with our dedicated team.</p>',
      banner_image: 'assets/images/cargo-center/ContactUsBanner.jpg',
    },
  ];

  contact_list = [
    // {
    //   id: 0,
    //   section: 'Capacity Control',
    //   header: 'SITA HDQFCUL',
    //   tel: '+94 197333203',
    //   mob: '+94 744443203',
    //   fax: '',
    //   email: 'capcon@srilankan.com',
    // },
    // {
    //   id: 1,
    //   section: 'Customer Support Unit (CSU)',
    //   header: '',
    //   tel: '+94 197333344',
    //   mob: '',
    //   fax: '',
    //   email: 'customersupportunit@srilankan.com',
    // },
    {
      id: 2,
      section: 'Bag It',
      header: '',
      tel: '+94 197333255',
      mob: '+94 744443255',
      fax: '',
      email: 'hashir.mohamed@srilankan.com',
    },
    {
      id: 3,
      section: 'Manager Cargo Admin & Loigstics',
      header: 'SITA CMBDGUL',
      tel: '+94 197333269',
      mob: '+94 744443269',
      fax: '+94 1 9733 5268',
      email: 'thusharaw@srilankan.com',
    },
    {
      id: 4,
      section: 'Manager Cargo Operations',
      header: '',
      tel: '+94 197332451',
      mob: '+94 744442451',
      fax: '+94 197335275',
      email: 'shehan@srilankan.com',
    },
    {
      id: 5,
      section: 'Duty Airport Manager (24 Hours)',
      header: '',
      tel: '+94 197332449',
      mob: '+94 744442449',
      fax: '+94 197335267',
      email: 'dmcargo@srilankan.com',
    },
    {
      id: 6,
      section: 'Dangerous Goods Unit (24 Hours)',
      header: 'SITA CMBDGUL',
      tel: '+94 197332455',
      mob: '+94 744442455',
      fax: '+94 197335288',
      email: 'cargodg@srilankan.com',
    },
    {
      id: 7,
      section: 'Cargo Manager Standards & Procedures',
      header: '',
      tel: '+94 197332442',
      mob: '+94 744442442',
      fax: '+94 197335268',
      email: 'arewatteu@srilankan.com',
    },
    {
      id: 8,
      section: 'Cargo Manager-Overseas Operations (SriLankan Airlines)',
      header: '',
      tel: '+94 197332466',
      mob: '+94 744442466',
      fax: '+94 1 9733 5268',
      email: 'sujithw@srilankan.com',
    },
    {
      id: 9,
      section: 'Cargo Tracing (Irregularity Handling) 0800-1630hrs - only week days',
      header: 'SITA CMBFLUL',
      tel: '+94 197332458',
      mob: '+94 744442462',
      fax: '+94 197335267',
      email: 'cgotrace@srilankan.com',
    },
    {
      id: 10,
      section: 'Customer Support Unit (24 hours)',
      header: '',
      tel: '+94 1973 33344',
      mob: '',
      fax: '+94 197335268',
      email: 'customersupportunit@srilankan.com',
    },

  ]
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP021',
    //CompoentList: ['COM080','COM081'],
    CompoentList: ['COM081'],
    LanguageCode: 'CLG001',
  };
  ngOnInit(): void {
    this.contentService.getAllComponents(this.data).subscribe((result) => {
      //this.cargoContactBanner = JSON.parse(result[0].subComponent);
      this.contact_list = JSON.parse(result[0].subComponent);
    });
  }

}
