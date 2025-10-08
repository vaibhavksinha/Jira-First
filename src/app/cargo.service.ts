import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Cargo {
  cargo_id?: number;
  description: string;
  weight: number;
  sender: string;
  receiver: string;
}

@Injectable({ providedIn: 'root' })
export class CargoService {
  private apiUrl = 'http://localhost:8080/api/cargo';

  constructor(private http: HttpClient) {}

  getAllCargo(): Observable<Cargo[]> {
    return this.http.get<Cargo[]>(this.apiUrl);
  }

  addCargo(cargo: Cargo): Observable<Cargo> {
    return this.http.post<Cargo>(this.apiUrl, cargo);
  }

  updateCargo(cargo: Cargo): Observable<Cargo> {
    return this.http.put<Cargo>(`${this.apiUrl}/${cargo.cargo_id}`, cargo);
  }

  deleteCargo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}