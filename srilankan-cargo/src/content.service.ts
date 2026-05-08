import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from './environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ContentServices {
  // baseUrl: string = 'http://localhost:5268/'
   //  baseUrl: string = 'http://192.168.3.82/CubeAPI/' //test server
   //baseUrl: string = 'https://stg.srilankancargo.com/CubeAPI/'; // staging server 
   baseUrl: string = 'https://www.srilankancargo.com/CubeAPI/'; // live server 
   //baseUrl: string = 'http://52.77.124.167/CubeAPI/';
   //baseUrl: string = 'http://172.16.12.72/CubeAPI/'; // AWS server
   //baseUrl: string = 'http://172.16.12.32/CubeAPI/'; // AWS server
   //baseUrl: string = 'http://203.94.102.239/CubeAPI/'; // AWS server

  //baseUrl: string = '';

  // baseUrl: string = 'http://192.168.3.81/Server/'
  // baseUrl: string = 'http://cargotest.srilankan.com/server/'
  // cargoAPIURL: string = 'https://localhost:7082/'
  //cargoAPIURL: string = 'https://stg.srilankancargo.com/CargoAPI/'; //staging server
  cargoAPIURL: string = 'https://www.srilankancargo.com/CargoAPI/'; //live server
  //cargoAPIURL: string = 'http://172.16.12.72/CargoAPI/'; //AWS server
  //cargoAPIURL: string = 'http://203.94.102.239/CargoAPI/'; //AWS server
  //cargoAPIURL: string = 'http://172.16.12.32/CargoAPI/'; //AWS server
  //cargoAPIURL: string = 'http://192.168.3.82/CargoAPI/' // test server
  //cargoAPIURL: string = 'http://192.168.3.81/server/'
  token: string = '';
  constructor(private http: HttpClient) {}

  public getAllComponents(data: any): Observable<any> {
    return this.http.post(
      this.baseUrl + 'api/subcomponent/GetSubGetcomponent',
      data
    );
  }

  // public getFlightShedule(data: any): Observable<any> {
  //     return this.http.post(this.cargoAPIURL + 'FlightSchedule/GetFlightScheduleByOriginToDestinationAndDate', data)
  // }

  public getAPIToken(): Observable<any> {
    var a = this.http.get(this.cargoAPIURL + 'api/Token', {});
    return a;
  }

  public getFlightShedule(data: any, token: string): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.post(
      this.cargoAPIURL +
        'FlightSchedule/GetFlightScheduleByOriginToDestinationAndDate',
      data,
      { headers }
    );
  }

  public getComponentDetail(data: any): Observable<any> {
    return this.http.post(
      this.baseUrl + 'api/subcomponent/SubGetcomponent',
      data
    );
  }

  public saveUserData(data: any): Observable<any> {
    return this.http.post(
      this.cargoAPIURL + 'api/RequestQuote/SaveUserDetails',
      data
    );
  }

  public getRequestTypes(data: any): Observable<any> {
    return this.http.post(
      this.cargoAPIURL + 'api/RequestQuote/GetRequestType',
      data
    );
  }

  async requestToken() {
    const clientCredentials = {
      clientId: environment.clientId,
      clientSecret: environment.clientSecret,
    };

    try {
      // const response = await this.http.post('https://localhost:7082/api/Token/requestToken', clientCredentials).toPromise();
      // let token=response.token
      // return response;
      // localStorage.setItem('token', response['token']);
      const response = await this.http
        .post(this.cargoAPIURL + 'api/Token/requestToken', clientCredentials)
        .toPromise();
      console.log('From API');
      console.log(response);
      //const response = false;
      if (response) {
        // return response;
        let token = (response as { token: string }).token;
        // return token;// "token value from API"
        localStorage.setItem('token', token);
        return token;
      } else {
        console.error('No response from API');
      }
    } catch (error) {
      console.error(error);
      return error;
    }
  }

  /**--------use for home to special services index redirection------- */
  message: any;
  setMessage(datas: any) {
    this.message = datas;
  }

  getMessage() {
    return this.message;
  }
}
