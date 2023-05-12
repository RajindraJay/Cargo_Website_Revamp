import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit {
  @Input() footer_data: any;

  footerDescription =
    'Since 1979, SriLankan Airlines has taken Sri Lanka to the world and brought the world to Sri Lanka. Today, the Airline connects to a global network of 36 destinations in 21 countries, using an all- Airbus fleet of widebody and narrowbody aircraft. SriLankan Cargo, the cargo arm of SriLankan Airlines also maintains an extensive network of partners through which it connects to over 200 destinations, worldwide.';

  footer_socialMedia = [
    {
      id: '1',
      media_icon: 'bi bi-linkedin',
      media_link: 'https://lk.linkedin.com/company/srilankan-airlines-official',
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
      label: 'Bag It',
      link: '/products/special-services#0',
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

  constructor(
    private router: Router,
    private contentService: ContentServices
  ) {}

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

  /**-----redirect to webpage, appstore, googlestore according to the browser-------- */

  redirectToStore(): void {
    const storeUrl = this.isAppleDevice()
      ? this.appleStoreUrl
      : this.isAndroidDevice()
      ? this.googlePlayStoreUrl
      : '';
    if (storeUrl) {
      window.location.href = storeUrl;
    } else {
      this.router.navigate(['/about-us/news-highlights'], {
        fragment: 'appbanner',
      });
    }
  }

  /**-------select tab number to be redirected to--------- */

  onclickGetTabId(index: string, finalUrl: string) {
    this.contentService.setMessage(index);
    this.router.navigate([finalUrl]);
  }

  /**-----footer headings navigator controllers-------- */

  redirectTo(url: string) {
    if (url == 'app') {
      this.redirectToStore();
    } else {
      if (url.includes('http')) {
        window.open(url, '_blank');
      } else {
        if (url.includes('#')) {
          var finalUrl = url.split('#')[0];
          var finalTabIndex = url.split('#')[1];
          this.onclickGetTabId(finalTabIndex, finalUrl);
        } else {
          this.router.navigate([url]);
        }
      }
    }
  }


  /**----redirectto Home------ */
  redirectByFooterLogo(){
    this.router.navigate(['/home'])
  }
}
