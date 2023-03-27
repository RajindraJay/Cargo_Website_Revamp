import { Component, Input, OnInit,EventEmitter, Output } from '@angular/core';
import { Router, ActivatedRoute, NavigationExtras } from '@angular/router';
import { MatTabGroup } from '@angular/material/tabs';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-special-service-item',
  templateUrl: './special-service-item.component.html',
  styleUrls: ['./special-service-item.component.scss']
})
export class SpecialServiceItemComponent implements OnInit {
  @Input() special_service_data:any;
  @Output() selectedIndex:any;

  

  constructor(private router: Router,private contentService: ContentServices) { }

  ngOnInit(): void {
  }

  onclickGetTabId(index:string){
    this.contentService.setMessage(index)
    this.router.navigate(['/products/special-services']);

  }

}
