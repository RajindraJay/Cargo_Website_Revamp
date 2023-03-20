import { Component, Input, OnInit } from '@angular/core';
import { Router, ActivatedRoute, NavigationExtras } from '@angular/router';
import { MatTabGroup } from '@angular/material/tabs';

@Component({
  selector: 'app-special-service-item',
  templateUrl: './special-service-item.component.html',
  styleUrls: ['./special-service-item.component.scss']
})
export class SpecialServiceItemComponent implements OnInit {
  @Input() special_service_data:any;

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onclickGetTabId(index:string){
    this.router.navigate(['/products/special-services'],{fragment:'explore'});
  }

}
