import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-news-highlight-card',
  templateUrl: './news-highlight-card.component.html',
  styleUrls: ['./news-highlight-card.component.scss']
})
export class NewsHighlightCardComponent implements OnInit {
  @Input() newsItem:any

  constructor() { }

  ngOnInit(): void {
  }

}
