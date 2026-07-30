import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Usuario } from '../models/usuario';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class usuarioService {
  private apiurl =   'https://localhost:7123/api/Usuario';

  constructor(private http: HttpClient) {}

  obtenerUsuarioTodos(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiurl);
  }

  obtenerUsaurioPorId(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiurl}/${id}`);
  }

  crearUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiurl, usuario);
  }

  eliminarUsuario(id: number): Observable<any> {
    return this.http.delete(`${this.apiurl}/${id}`);
  }

  actualizarUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(this.apiurl, usuario);
  }

  registrarUsuario(usuario: any): Observable<any> {
    return this.http.post(`${this.apiurl}/Registrar`, usuario)
  }

  login(credenciales: {correo: string, contrasena: string}): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.apiurl}/login`, credenciales);
  }
}
