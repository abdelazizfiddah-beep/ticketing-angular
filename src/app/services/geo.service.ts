import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({providedIn: 'root'})
export class GeoService {
  constructor(private http: HttpClient) {}

  getRegions(): Observable<any[]> {
    return this.http.get<any[]>('https://geo.api.gouv.fr/regions');
  }

  getDepartements(codeRegion: string): Observable<any[]> {
    return this.http.get<any[]>(`https://geo.api.gouv.fr/regions/${codeRegion}/departements`);
  }

  getCommunes(codeDepartement: string): Observable<any[]> {
    return this.http.get<any[]>(`https://geo.api.gouv.fr/departements/${codeDepartement}/communes`);
  }
}
