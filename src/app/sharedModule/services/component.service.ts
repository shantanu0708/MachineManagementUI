import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Component } from '../Interfaces/component.interface';

@Injectable({
  providedIn: 'root'
})
export class ComponentService {
  private apiUrl = 'https://localhost:7028/api/componentmaster';
  constructor(private http: HttpClient) { }

 getAll() {
     return this.http.get<Component[]>(this.apiUrl);
   }
 
   getById(id: number) {
     return this.http.get<Component>(`${this.apiUrl}/${id}`);
   }
 
   create(data: Component) {
     return this.http.post(this.apiUrl, data);
   }
 
   update(id: number, data: Component) {
     return this.http.put(`${this.apiUrl}/${id}`, data);
   }
 
   delete(id: number) {
     return this.http.delete(`${this.apiUrl}/${id}`);
   }
}
