import { Component } from '@angular/core';
import {
  Router,
  NavigationStart,
  NavigationCancel,
  NavigationEnd,
} from '@angular/router';
import {
  Location,
  LocationStrategy,
  PathLocationStrategy,
} from '@angular/common';
import { filter } from 'rxjs/operators';

declare let $: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [
    Location,
    {
      provide: LocationStrategy,
      useClass: PathLocationStrategy,
    },
  ],
})
export class AppComponent {
  title = 'srilankan-cargo';
  location: any;
  routerSubscription: any;
  constructor(private router: Router) {}

  ngOnInit() {
    this.recallJsFuntions();
  }

  recallJsFuntions() {
    this.router.events.subscribe(
      (event)=>{
        if(event instanceof NavigationStart){
          console.log("navigation start")
          $('app-preloader').fadeIn('slow');
        }
        if(event instanceof NavigationEnd){
          console.log("navigation end");
          $('app-preloader').fadeOut('slow');
          $('.outlet-wrapper').css('visibility','visible');
        }
      }
    )
    // this.router.events.subscribe((event) => {
    //   if (event instanceof NavigationStart) {
    //     $('.preloader').fadeIn('slow');
    //   }
    // });
    // this.routerSubscription = this.router.events
    //   .pipe(
    //     filter(
    //       (event) =>
    //         event instanceof NavigationEnd || event instanceof NavigationCancel
    //     )
    //   )
    //   .subscribe((event) => {
    //     $.getScript('../assets/js/custom.js');
    //     $('.preloader').fadeOut('slow');
    //     this.location = this.router.url;
    //     if (!(event instanceof NavigationEnd)) {
    //       return;
    //     }
    //     window.scrollTo(0, 0);
    //     console.log(event);
    //   });
  }
}
