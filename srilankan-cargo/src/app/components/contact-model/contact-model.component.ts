import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-contact-model',
  templateUrl: './contact-model.component.html',
  styleUrls: ['./contact-model.component.scss']
})
export class ContactModelComponent implements OnInit {

  @Input() 
  contactOne:any;
  contactTwo: any; 
  contactMail:any;

  bg:string='assets/images/footer-img.jpeg'
  constructor() { }

  ngOnInit(): void {
  }

}
