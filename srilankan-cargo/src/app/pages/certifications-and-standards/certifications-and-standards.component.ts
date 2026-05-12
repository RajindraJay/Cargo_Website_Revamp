import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-certifications-and-standards',
  templateUrl: './certifications-and-standards.component.html',
  styleUrls: ['./certifications-and-standards.component.scss']
})
export class CertificationsAndStandardsComponent implements OnInit {
  certifications = [
    {
      id: 1,
      title: 'SriLankan Cargo Secures South Asia\'s First IATA Lithium Battery Certification',
      description: 'SriLankan Cargo has become South Asia\'s first airline cargo division to receive the prestigious CEIV Lithium Batteries Certification from International Air Transport Association.',
      icon: 'assets/images/news-highlights/Lithium Battery.jpg'
    },
    {
      id: 2,
      title: 'SriLankan Cargo Named Finalist for Airline of the Year – Asia at World Air Cargo Awards',
      description: 'SriLankan Cargo was named a finalist for Airline of the Year – Asia at the World Air Cargo Awards 2025, held during the air cargo Europe trade fair at Messe München in Munich, Germany.',
      icon: 'assets/images/news-highlights/World Air Cargo Awards.jpg'
    },
    {
      id: 3,
      title: 'SriLankan Cargo Secures South Asia\'s First IATA Lithium Battery Certification',
      description: 'SriLankan Cargo has become South Asia\'s first airline cargo division to receive the prestigious CEIV Lithium Batteries Certification from International Air Transport Association.',
      icon: 'assets/images/news-highlights/Lithium Battery.jpg'
    }
  ];

  currentSlideIndex = 1;

  get visibleCertifications() {
    const total = this.certifications.length;
    const previousIndex = (this.currentSlideIndex - 1 + total) % total;
    const nextIndex = (this.currentSlideIndex + 1) % total;

    return [
      { ...this.certifications[previousIndex], position: 'left' },
      { ...this.certifications[this.currentSlideIndex], position: 'center' },
      { ...this.certifications[nextIndex], position: 'right' }
    ];
  }

  get paginationDots() {
    return this.certifications.map((_, index) => index);
  }

  awardAchievements = [
    {
      year: '2025',
      expanded: true,
      awards: [
        {
          title: 'SriLankan Cargo Achieves ISO 9001:2015 Quality Management Certification at Logistics Awards'
        },
        {
          title: 'SriLankan Cargo Clinches Silver in Airline Category at National Logistics Awards'
        }
      ]
    },
    {
      year: '2024',
      expanded: true,
      awards: [
        {
          title: 'SriLankan Airlines Secures Second Consecutive \'Emerging Cargo Airline\' Award at Arabian Cargo Awards'
        }
      ]
    },
    {
      year: '2023',
      expanded: false,
      awards: []
    },
    {
      year: '2022',
      expanded: false,
      awards: []
    }
  ];

  bannerData = {
    banner_heading: 'Certifications and Standards',
    banner_image: 'assets/images/conditions/product-banner_edited.jpg',
    banner_desc: '',
    breadcrumb: [
      { label: 'Home', url: '/home' },
      { label: 'About Us / Certifications & Standards', url: '' }
    ]
  };

  constructor() { }

  ngOnInit(): void {
  }

  nextSlide(): void {
    this.currentSlideIndex = (this.currentSlideIndex + 1) % this.certifications.length;
  }

  previousSlide(): void {
    this.currentSlideIndex = (this.currentSlideIndex - 1 + this.certifications.length) % this.certifications.length;
  }

  goToSlide(index: number): void {
    this.currentSlideIndex = index;
  }

  toggleYear(index: number): void {
    this.awardAchievements[index].expanded = !this.awardAchievements[index].expanded;
  }

}
