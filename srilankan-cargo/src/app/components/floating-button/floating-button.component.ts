import { Component, OnInit, HostListener } from '@angular/core';


@Component({
  selector: 'app-floating-button',
  templateUrl: './floating-button.component.html',
  styleUrls: ['./floating-button.component.scss']
})
export class FloatingButtonComponent implements OnInit {
  /**-------floating button status-------- */
  showButton = false;

/**----show or hide the button on scroll--- */
  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (document.body.scrollTop > 30 || document.documentElement.scrollTop > 30) {
      this.showButton = true;
    } else {
      this.showButton = false;
    }
  }

  constructor() { }

  ngOnInit(): void {
  }

  /*-------on click scroll to the top of the page------*/

  scrollToTop() {
    window.scroll({ top: 0, left: 0, behavior: 'smooth' });
  }

}
