import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Location1 } from '../Interfaces/location1.interface';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private apiUrl = 'https://localhost:7028/api/locationmaster';
  constructor(private http: HttpClient) { }

  getAll() {
    return this.http.get<Location1[]>(this.apiUrl);
  }

  getById(id: number) {
    return this.http.get<Location1>(`${this.apiUrl}/${id}`);
  }

  create(data : Location1) {
    return this.http.post<Location1[]>(this.apiUrl, data); 
  }

  update(id: number, data: Location1) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }
  
  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
