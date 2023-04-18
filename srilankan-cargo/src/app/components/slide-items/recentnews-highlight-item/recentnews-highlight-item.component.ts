import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-recentnews-highlight-item',
  templateUrl: './recentnews-highlight-item.component.html',
  styleUrls: ['./recentnews-highlight-item.component.scss']
})
export class RecentnewsHighlightItemComponent implements OnInit {

  @Input() recentNewsHighlight:any
  constructor(private router:Router,private contentServices: ContentServices) { }

  ngOnInit(): void {
  }

  viewRecentNews(newsId:any){
    this.router.navigate(['/about-us/news-highlights/news-details'],{queryParams:{newsId:newsId.SequenceNo}});
    this.contentServices.setMessage(newsId);
  }
}
