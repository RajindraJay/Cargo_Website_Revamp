import { Component, ElementRef, HostListener, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-page-banner',
  templateUrl: './page-banner.component.html',
  styleUrls: ['./page-banner.component.scss']
})
export class PageBannerComponent implements OnInit {
  @Input() banner_data:any
  imageSource!:string;


  constructor(private elementRef: ElementRef) { }

  @HostListener('window:resize',['$event'])
  onResize(event:any){
     this.setImageSource();
  }

  ngOnInit(): void {
    this.setImageSource();
  }


  setImageSource() {
    console.log(this.banner_data);
    const windowWidth = this.elementRef.nativeElement.ownerDocument.defaultView.innerWidth;
    const baseImagePath =this.banner_data.banner_image; // Base image path with the .jpg extension
    
    let imageSuffix = ''; // Initialize the image suffix

    if (windowWidth < 768) {
      imageSuffix = '-mobile';
    } else if (windowWidth >= 768 && windowWidth < 992) {
      imageSuffix = '-mobile';
    } else {
      imageSuffix = '';
    }

    // Remove the .jpg extension from the baseImagePath and then add the imageSuffix
    this.imageSource = `${baseImagePath.replace('.jpg', '')}${imageSuffix}.jpg`;
    console.log(this.imageSource)
  }

}
