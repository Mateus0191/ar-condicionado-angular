import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ArCondicionadoService {

  private apiUrl = 'http://127.0.0.1:8000/calcular';

  constructor(private http: HttpClient) {}

  calcular(temperatura: number, pessoas: number): Observable<any> {
    return this.http.post<any>(this.apiUrl, {
      temperatura,
      pessoas
    });
  }
}