import { Injectable } from '@angular/core';
import * as Notiflix from 'notiflix';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  showSuccess(message: string) {
    Notiflix.Notify.success(message);
  }

  showError(message: string) {
    Notiflix.Notify.failure(message);
  }

  showInfo(message: string) {
    Notiflix.Notify.info(message);
  }

  showWarning(message: string) {
    Notiflix.Notify.warning(message);
  }

  showReportSuccess(title:string,message:string,button:string){
    Notiflix.Report.success(title,message,button);
  }

  showReportError(title:string,message:string,button:string){
    Notiflix.Report.warning(title,message,button);
  }

  // loaders
  notiflixLoadingCircle(){
    Notiflix.Loading.circle();
  }

  notiflixLoadingCircleRemove(){
    Notiflix.Loading.remove();
  }

  notiflixBlockDots(){
    Notiflix.Block.dots('.js-element');
  }

  notiflixBlockDotsRemove(){
    Notiflix.Block.remove('.js-element');
  }
  constructor() { }
}
