import { Component, ElementRef, HostListener, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-carosel-item',
  templateUrl: './main-carosel-item.component.html',
  styleUrls: ['./main-carosel-item.component.scss']
})
export class MainCaroselItemComponent implements OnInit {
  @Input() data: any;

  imageSource!:string;


  constructor(private router:Router,private elementRef: ElementRef) {
    
   }

   @HostListener('window:resize',['$event'])
   onResize(event:any){
      this.setImageSource();
   }

  ngOnInit(): void {
    this.setImageSource();
    // console.log(this.data)  
  }

  setImageSource() {
    const windowWidth = this.elementRef.nativeElement.ownerDocument.defaultView.innerWidth;
    console.log(this.data.image)
    const baseImagePath =this.data.image; // Base image path with the .jpg extension
    
    let imageSuffix = ''; // Initialize the image suffix

    if (windowWidth < 768) {
      imageSuffix = '-mobile';
    } else if (windowWidth >= 768 && windowWidth < 992) {
      imageSuffix = '-mobile';
    } else {
      imageSuffix = '';
    }


    // if (windowWidth < 768) {
    //   imageSuffix = '-mobile';
    // }else {
    //   imageSuffix = '-desktop';
    // }

    // Remove the .jpg extension from the baseImagePath and then add the imageSuffix
    this.imageSource = `${baseImagePath.replace('.jpg', '')}${imageSuffix}.jpg`;
  }



  redirectTo(route:string){
    if(route!=="undefined"){
      if(route.includes("http")){
        window.open(route,"_blank");
      }else{
        this.router.navigate([route])
      }
    }

  }

}
