import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class ContentServices {

    // baseUrl: string = 'http://localhost:5268/'
    // baseUrl: string = 'http://192.168.3.81/server/'
    baseUrl: string = 'http://cargotest.srilankan.com/server/'
    cargoAPIURL: string = 'https://localhost:7082/'
    token:string=''
    constructor(private http: HttpClient) { }

    public getAllComponents(data: any): Observable<any> {
        return this.http.post(this.baseUrl + 'api/subcomponent/GetSubGetcomponent', data)
    }

    public getFlightShedule(data: any): Observable<any> {
        return this.http.post(this.cargoAPIURL + 'FlightSchedule/GetFlightScheduleByOriginToDestinationAndDate', data)
    }

    public getAPIToken(): Observable<any> {
        var a=this.http.get(this.cargoAPIURL + 'api/Token', {})
        return a;
    }

    public testToken(data: any,token :string): Observable<any> {



        //const token2 = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMSIsImp0aSI6ImI0MmE5Mjc2LTdlMGMtNGExYi1iZDQ0LTMwM2FiOGUzNzIxZiIsImV4cCI6MTY3NTA4NTQwMywiaXNzIjoiQ2FyZ29BUEkiLCJhdWQiOiJDYXJnb0FQSSJ9.VP5nfZKpNPIM2b8ROxO0N2HrAPYZ_ftSvYDGo-j-XLA';
        const headers = new HttpHeaders({
          'Authorization': `Bearer ${token}`
        });
        return this.http.post(this.cargoAPIURL + 'FlightSchedule/GetFlightScheduleByOriginToDestinationAndDate', data, { headers });
        // this.getAPIToken().subscribe(res => {
        //     this.token = res;            
        //     // Use the tkn variable in your code
        //   });  
          
        //   const headers = new HttpHeaders({
        //     'Authorization': `Bearer ${this.token}`
        // });
        //   return this.http.post(this.cargoAPIURL + 'FlightSchedule/GetFlightScheduleByOriginToDestinationAndDate', data, { headers });      
    }

    public getComponentDetail(data: any): Observable<any> {
        return this.http.post(this.baseUrl + 'api/subcomponent/SubGetcomponent', data)
    }
}
