import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-news-highlight-card',
  templateUrl: './news-highlight-card.component.html',
  styleUrls: ['./news-highlight-card.component.scss']
})
export class NewsHighlightCardComponent implements OnInit {
  @Input() newsItem:any

  constructor(private router:Router,private contentServices: ContentServices) { }

  ngOnInit(): void {
  }

  moreNewsDetails(newsId:any){
    console.log(newsId)
    this.router.navigate(['/about-us/news-highlights/news-details'],{queryParams:{newsId:newsId.SequenceNo}});
    this.contentServices.setMessage(newsId);
  }

  

}
