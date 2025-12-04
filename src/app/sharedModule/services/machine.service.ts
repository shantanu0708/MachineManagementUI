import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Machine } from '../Interfaces/machine.interface';

@Injectable({
  providedIn: 'root'
})
export class MachineService {
  private apiUrl = 'https://localhost:7028/api/machinemaster';

  constructor(private http: HttpClient) { }

  getAll() {
    return this.http.get<Machine[]>(this.apiUrl);
  }

  getById(id: number) {
    return this.http.get<Machine>(`${this.apiUrl}/${id}`);
  }

  create(data: Machine) {
    return this.http.post(this.apiUrl, data);
  }

  update(id: number, data: Machine) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
