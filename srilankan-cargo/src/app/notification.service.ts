import { Injectable } from '@angular/core';
import * as Notiflix from 'notiflix';
@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  showSuccess(message: string) {
    Notiflix.Notify.init({
      success: {
        background: '#32c682',
        textColor: '#fff',
        childClassName: 'notiflix-notify-success',
        notiflixIconColor: 'rgba(0,0,0,0.2)',
        fontAwesomeClassName: 'fas fa-check-circle',
        fontAwesomeIconColor: 'rgba(0,0,0,0.2)',
        backOverlayColor: 'rgba(255,255,255,0.8)',
        }
    });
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
    Notiflix.Loading.init({
      backgroundColor: 'rgba(255,255,255,0.8)',
      svgColor:'#212121'
    });
    Notiflix.Loading.circle();
  }

  notiflixLoadingCircleRemove(){
    Notiflix.Loading.remove();
  }

  constructor() { }
}
