import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ComponentOperation } from '../Interfaces/componentoperation.interface';
import { core } from '@angular/compiler';

@Injectable({
  providedIn: 'root'
})
export class ComponentoperationService {
  private apiUrl = 'https://localhost:7028/api/componentoperationmaster';
  constructor(private http: HttpClient) { }

  getAll() {
      return this.http.get<ComponentOperation[]>(this.apiUrl);
    }
  
    getById(id: number) {
      return this.http.get<ComponentOperation>(`${this.apiUrl}/${id}`);
    }
  
    create(data: ComponentOperation) {
      return this.http.post(this.apiUrl, data);
    }
  
    update(id: number, data: ComponentOperation) {
      return this.http.put(`${this.apiUrl}/${id}`, data);
    }
  
    delete(id: number) {
      return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
