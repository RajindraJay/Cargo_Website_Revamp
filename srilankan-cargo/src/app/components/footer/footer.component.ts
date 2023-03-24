import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit {
  @Input() footer_data: any;

  footerDescription =
    'Since 1979, SriLankan Airlines has taken Sri Lanka to the world and brought the world to Sri Lanka. Today, the Airline connects to a global network of 34 destinations in 21 countries, using an all- Airbus fleet of widebody and narrowbody aircraft. SriLankan Airlines also maintains an extensive network of partners through which it connects to over 200 destinations, worldwide.';

  footer_socialMedia = [
    {
      id: '1',
      media_icon: 'bi bi-linkedin',
      media_link: 'https://www.linkedin.com/showcase/srilankanengineering/',
    },
    {
      id: '2',
      media_icon: 'bi bi-facebook',
      media_link: 'https://www.facebook.com/flysrilankan',
    },
    {
      id: '3',
      media_icon: 'bi bi-twitter',
      media_link: 'https://twitter.com/flysrilankan',
    },
    {
      id: '4',
      media_icon: 'bi bi-youtube',
      media_link: 'https://www.youtube.com/channel/UCU_e10UGVQS8JikgDpwvdag',
    },
    {
      id: '5',
      media_icon: 'bi bi-instagram',
      media_link: 'https://www.instagram.com/srilankanairlinesofficial/',
    },
  ];

  top_nav_links = [
    {
      id: '1',
      label: 'Login',
      link: 'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
    },
    {
      id: '2',
      label: 'Bag it',
      link: '',
    },
    {
      id: '3',
      label: 'Mobile App',
      link: 'app',
    },
    {
      id: '4',
      label: 'Statistics',
      link: '/ground-handling/statistics',
    },
    {
      id: '5',
      label: 'Flight Schedule',
      link: '/about-us/flight-schedule',
    },
    {
      id: '6',
      label: 'Reservations',
      link: 'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
    },
  ];

  footer_policies = [
    {
      id: '1',
      label: 'Privacy Policy',
      link: 'https://www.srilankan.com/en_uk/Corporate/privacy-policy',
    },
    {
      id: '2',
      label: 'Cookie Policy',
      link: 'https://www.srilankan.com/en_uk/Corporate/cookie-policy',
    },
    {
      id: '3',
      label: 'Legal Notice',
      link: 'https://www.srilankan.com/en_uk/Corporate/legal-notice',
    },
    {
      id: '4',
      label: 'Ⓒ 2023 SriLankan IT Systems. All rights reserved',
      link: '',
    },
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {}

  private appleStoreUrl = 'https://apps.apple.com/us/app/your-app/id1438482460';
  private googlePlayStoreUrl =
    'https://play.google.com/store/apps/details?id=com.srilankan.CARGO&hl=en&gl=US';

  private isAppleDevice(): boolean {
    return /iPad|iPhone|iPod/.test(navigator.userAgent);
  }

  private isAndroidDevice(): boolean {
    return /Android/.test(navigator.userAgent);
  }

  redirectToStore(): void {
    const storeUrl = this.isAppleDevice()
      ? this.appleStoreUrl
      : this.isAndroidDevice()
      ? this.googlePlayStoreUrl
      : '';
    if (storeUrl) {
      window.location.href = storeUrl; // or use the router.navigate to navigate via Angular router
    } else {
      window.location.href =
        'http://192.168.37.52:4200/about-us/news-highlights';
    }
  }

  redirectTo(url: string) {
    if (url == 'app') {
      console.log(url);
      this.redirectToStore();
    } else {
      if (url.includes('http')) {
        window.location.replace(url);
      } else {
        this.router.navigate([url]);
      }
    }
  }
}
