import { Component, Input, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';


@Component({
  selector: 'app-vertical-contact-tab',
  templateUrl: './vertical-contact-tab.component.html',
  styleUrls: ['./vertical-contact-tab.component.scss']
})
export class VerticalContactTabComponent implements OnInit {
  @Input() verticalTabData:any

  selectedTab=0;
  incoming=0;

  constructor(private contentService: ContentServices) { }

  ngOnInit(): void {
  }

}
