import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-news-highlight-card',
  templateUrl: './news-highlight-card.component.html',
  styleUrls: ['./news-highlight-card.component.scss']
})
export class NewsHighlightCardComponent implements OnInit {
  @Input() newsItem:any

  constructor(private router:Router) { }

  ngOnInit(): void {
  }

  moreNewsDetails(newsId:string){
    console.log(newsId)
    this.router.navigate(['/about-us/news-highlights/news-details'],{queryParams:{newsId:newsId}});

  }

}
