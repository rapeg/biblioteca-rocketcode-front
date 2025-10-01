import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Inventario } from '../../../models/inventario';

export enum TipoOperacion {
  SUMA = 'SUMA',
  RESTA = 'RESTA'
}


@Injectable({
  providedIn: 'root'
})
export class InventarioService {

  private baseUrl = 'http://localhost:8080/api/v1/inventarios';

  constructor(private http: HttpClient) {}

  obtenerPorId(id: number): Observable<Inventario> {
    return this.http.get<Inventario>(`${this.baseUrl}/${id}`);
  }

  listarInventarios(): Observable<Inventario[]> {
    return this.http.get<Inventario[]>(this.baseUrl);
  }

  actualizarInventario(id: number, data: { cantidad: number, idLibro: number, tipoOperacion: TipoOperacion }): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, data);
  }
}
