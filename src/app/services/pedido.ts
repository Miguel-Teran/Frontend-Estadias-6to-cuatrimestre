import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { pedido } from '../models/pedido';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class pedidoService {
  private apiurl = 'https://localhost:7123/Api/Pedido';

  constructor(private http: HttpClient) {}

  pedidoObtenerTodos(): Observable<pedido[]>{
    return this.http.get<pedido[]>(this.apiurl);
  }

  pedidoObtenerPorId(id: number): Observable<pedido> {
    return this.http.get<pedido>(`${this.apiurl}/${id}`);
  }

  pedidoCrear(pedido: pedido): Observable<pedido> {
    return this.http.post<pedido>(this.apiurl, pedido);
  }

  pedidoEliminar(id: number): Observable<pedido> {
    return this.http.delete<pedido>(`${this.apiurl}/${id}`);
  }

  pedidoActualizar(pedido: pedido): Observable<pedido>{
    return this.http.put<pedido>(this.apiurl, pedido);
  }
}
