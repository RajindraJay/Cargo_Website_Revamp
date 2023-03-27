import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recentnews-highlight-item',
  templateUrl: './recentnews-highlight-item.component.html',
  styleUrls: ['./recentnews-highlight-item.component.scss']
})
export class RecentnewsHighlightItemComponent implements OnInit {

  @Input() recentNewsHighlight:any
  constructor(private router:Router) { }

  ngOnInit(): void {
  }

  viewRecentNews(newsId:string){
    this.router.navigate(['/about-us/news-highlights/news-details'],{queryParams:{newsId:newsId}});
  }
}
