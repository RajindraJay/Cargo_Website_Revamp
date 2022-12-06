import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-main-carosel-item',
  templateUrl: './main-carosel-item.component.html',
  styleUrls: ['./main-carosel-item.component.scss']
})
export class MainCaroselItemComponent implements OnInit {
  @Input() data: any;

  constructor() { }

  ngOnInit(): void {
  }

}
