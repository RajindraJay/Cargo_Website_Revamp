import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-network-pg',
  templateUrl: './our-network-pg.component.html',
  styleUrls: ['./our-network-pg.component.scss']
})
export class OurNetworkPgComponent implements OnInit {
   /*-----Main Banner-----------*/
   ourNetworkBannerData = [
    {
      id: '1',
      banner_heading: 'Our Network',
      banner_desc:
        '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.&nbsp;</p><p>Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellu</p>',
      banner_image: '/assets/images/our-network/net-3.jpg',
    },
  ];

  /*-----content dataset---with images---*/
  contentDataset=[
    {
      id:'1',
      title:'Connecting your cargo with the world',
      content:'<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis.</p><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis.</p>',
      images:[
        '/assets/images/our-network/net-1.jpg',
        '/assets/images/our-network/net-2.jpg',
        '/assets/images/our-network/net-3.jpg'
      ]
    }
  ]

  constructor() { }

  ngOnInit(): void {
  }

}
