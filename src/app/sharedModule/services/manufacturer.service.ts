import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Machinemanufacturer } from '../Interfaces/machinemanufacturer.interface';

@Injectable({
  providedIn: 'root'
})
export class ManufacturerService {
  private apiUrl = 'https://localhost:7028/api/machinemanufacturer';

  constructor(private http: HttpClient) { }

  
    getAll() {
      return this.http.get<Machinemanufacturer[]>(this.apiUrl);
    }
  
    getById(id: number) {
      return this.http.get<Machinemanufacturer>(`${this.apiUrl}/${id}`);
    }
  
    create(data: Machinemanufacturer) {
      return this.http.post(this.apiUrl, data);
    }
  
    update(id: number, data: Machinemanufacturer) {
      return this.http.put(`${this.apiUrl}/${id}`, data);
    }
  
    delete(id: number) {
      return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
