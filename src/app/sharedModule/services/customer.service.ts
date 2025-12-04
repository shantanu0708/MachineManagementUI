import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Customer } from '../Interfaces/customer.interface';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = 'https://localhost:7028/api/customermaster';
  constructor(private http: HttpClient) { }

  getAll() {
    return this.http.get<Customer[]>(this.apiUrl);
  }

  getById(id: number) {
    return this.http.get<Customer>(`${this.apiUrl}/${id}`);
  }
  
  create(data: Customer) {
    return this.http.post<Customer[]>(this.apiUrl, data);
  }

  update(id: number, data: Customer) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }
    
  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
