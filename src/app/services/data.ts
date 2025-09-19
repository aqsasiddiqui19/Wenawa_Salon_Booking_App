import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Stylist } from '../models/stylist.model';
import { map } from 'rxjs/operators';
import { Service } from '../models/service.model';

@Injectable({
  providedIn: 'root',

})

export class Data {

  private apiUrl = '/assets/data/services.json';
  private apiStylistUrl = '/assets/data/stylists.json';


  constructor(private http: HttpClient) { }

  getAllServices(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(data => {
        console.log("Hair services count:", data.Service.hairServices?.length);
        console.log("Skin services count:", data.Service.skinServices?.length);
        console.log("Nail services count:", data.Service.nailServices?.length);

        return [
          ...(data.Service.hairServices || []).map((s: any) => ({ ...s, category: 'Hair' })),
          ...(data.Service.skinServices || []).map((s: any) => ({ ...s, category: 'Skin' })),
          ...(data.Service.nailServices || []).map((s: any) => ({ ...s, category: 'Nail' }))
        ];
      })
    );
  }

  getHairServices(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(data => (data.Service.hairServices || [])
        .map((s: any) => ({ ...s, category: 'Hair' }))
      )
    );
  }

  getSkinServices(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(data => (data.Service.skinServices || []).map((s: any) => ({ ...s, category: 'Skin' })),
      )
    );
  }

  getNailServices(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(data => (data.Service.nailServices || []).map((s: any) => ({ ...s, category: 'Nail' }))
      )
    );
  }

  getAllStylists(): Observable<Stylist[]> {
    return this.http.get<any>(this.apiStylistUrl).pipe(
      map(data => {
        console.log("Hair stylists count:", data.Stylist.hairStylists?.length);
        console.log("Skin stylists count:", data.Stylist.skinStylists?.length);
        console.log("Nail stylists count:", data.Stylist.nailStylists?.length);

        return [
          ...(data.Stylist.hairStylists || []).map((s: any) => ({ ...s, category: 'HairStylist' })),
          ...(data.Stylist.skinStylists || []).map((s: any) => ({ ...s, category: 'SkinStylist' })),
          ...(data.Stylist.nailStylists || []).map((s: any) => ({ ...s, category: 'NailStylist' }))
        ];
      })
    );
  }

  getHairStylists(): Observable<any[]> {
    return this.http.get<any>(this.apiStylistUrl).pipe(
      map(data => (data.Stylist.hairStylists || []).map((s: any) => ({ ...s, category: 'HairStylist' }))
      )
    );
  };

  getSkinStylists(): Observable<any[]> {
    return this.http.get<any>(this.apiStylistUrl).pipe(
      map(data => (data.Stylist.skinStylists || []).map((s: any) => ({ ...s, category: 'SkinStylist' }))
      )
    );
  };

  getNailStylists(): Observable<any[]> {
    return this.http.get<any>(this.apiStylistUrl).pipe(
      map(data => (data.Stylist.nailStylists || []).map((s: any) => ({ ...s, category: 'NailStylist' }))
      )
    );
  };

}




