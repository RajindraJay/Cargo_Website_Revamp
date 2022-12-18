import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-recentnews-highlight-item',
  templateUrl: './recentnews-highlight-item.component.html',
  styleUrls: ['./recentnews-highlight-item.component.scss']
})
export class RecentnewsHighlightItemComponent implements OnInit {

  @Input() recentNewsHighlight:any
  constructor() { }

  ngOnInit(): void {
  }

}
